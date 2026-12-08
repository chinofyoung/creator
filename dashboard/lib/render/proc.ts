import { spawn, execFile } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import type { ManifestEntry } from '../types';

export type RunResult = { code: number | null; signal: string | null; stdout: string; stderr: string };
export type Runner = (
  cmd: string,
  args: string[],
  opts?: {
    cwd?: string;
    env?: NodeJS.ProcessEnv;
    onLine?: (line: string, stream: 'stdout' | 'stderr') => void;
    onSpawn?: (pid: number) => void;
  },
) => Promise<RunResult>;

/** Spawn without a shell; lines are split on \r or \n (Remotion redraws with \r). */
export const runProcess: Runner = (cmd, args, opts = {}) =>
  new Promise((resolve, reject) => {
    const child = spawn(cmd, args, {
      cwd: opts.cwd,
      env: opts.env ?? process.env,
      stdio: ['ignore', 'pipe', 'pipe'],
      // Own process group on POSIX so killTree can signal the whole group.
      detached: process.platform !== 'win32',
      windowsHide: true,
    });
    if (child.pid && opts.onSpawn) opts.onSpawn(child.pid);
    let stdout = '';
    let stderr = '';
    const pending = { stdout: '', stderr: '' };
    const feed = (stream: 'stdout' | 'stderr', chunk: string) => {
      if (!opts.onLine) return;
      const parts = (pending[stream] + chunk).split(/[\r\n]/);
      pending[stream] = parts.pop() ?? '';
      for (const p of parts) if (p.length) opts.onLine(p, stream);
    };
    child.stdout.setEncoding('utf8');
    child.stderr.setEncoding('utf8');
    child.stdout.on('data', (d: string) => { stdout += d; feed('stdout', d); });
    child.stderr.on('data', (d: string) => { stderr += d; feed('stderr', d); });
    child.on('error', reject);
    child.on('close', (code, signal) => {
      for (const s of ['stdout', 'stderr'] as const) if (pending[s].length) opts.onLine?.(pending[s], s);
      resolve({ code, signal, stdout, stderr });
    });
  });

export function isAlive(pid: number): boolean {
  try {
    process.kill(pid, 0);
    return true;
  } catch (e) {
    return (e as NodeJS.ErrnoException).code === 'EPERM';
  }
}

/** Descendant pids of `root` from `ps -A -o pid=,ppid=` output (recursive). */
export function descendantsFromPs(psOutput: string, root: number): number[] {
  const kids = new Map<number, number[]>();
  for (const line of psOutput.split('\n')) {
    const m = line.trim().match(/^(\d+)\s+(\d+)$/);
    if (!m) continue;
    const pid = Number(m[1]);
    const ppid = Number(m[2]);
    if (!kids.has(ppid)) kids.set(ppid, []);
    kids.get(ppid)!.push(pid);
  }
  const out: number[] = [];
  const seen = new Set<number>([root]);
  const stack = [root];
  while (stack.length) {
    for (const k of kids.get(stack.pop()!) ?? []) {
      if (seen.has(k)) continue;
      seen.add(k);
      out.push(k);
      stack.push(k);
    }
  }
  return out;
}

export type KillDeps = {
  platform?: NodeJS.Platform;
  /** Run a command, resolving with stdout (never rejects on non-zero exit). */
  exec?: (cmd: string, args: string[]) => Promise<string>;
  kill?: (pid: number, signal: NodeJS.Signals | 0) => void;
  alive?: (pid: number) => boolean;
  sleep?: (ms: number) => Promise<void>;
  graceMs?: number;
};

const defaultExec = (cmd: string, args: string[]) =>
  new Promise<string>((resolve) => {
    execFile(cmd, args, { maxBuffer: 16 * 1024 * 1024, windowsHide: true }, (_e, stdout) => resolve(String(stdout ?? '')));
  });

/**
 * Kill a process and everything below it.
 * win32: `taskkill /PID <pid> /T /F`.
 * Returns false (and does nothing) for an invalid pid (not an integer > 1).
 * POSIX: signal the process group (runProcess makes each child a group leader),
 * plus every descendant found via ps (Chrome launches in its own group).
 */
export async function killTree(pid: number, deps: KillDeps = {}): Promise<boolean> {
  // pids come from state files that may be corrupt: 0 is our own group, 1 -> kill(-1) hits everything.
  if (!Number.isInteger(pid) || pid <= 1) return false;
  const platform = deps.platform ?? process.platform;
  const exec = deps.exec ?? defaultExec;
  if (platform === 'win32') {
    await exec('taskkill', ['/PID', String(pid), '/T', '/F']);
    return true;
  }
  const kill = deps.kill ?? ((p: number, s: NodeJS.Signals | 0) => process.kill(p, s));
  const alive = deps.alive ?? isAlive;
  const sleep = deps.sleep ?? ((ms: number) => new Promise<void>((r) => setTimeout(r, ms)));
  const safe = (p: number, s: NodeJS.Signals) => {
    try { kill(p, s); } catch { /* already gone */ }
  };
  const targets = [...descendantsFromPs(await exec('ps', ['-A', '-o', 'pid=,ppid=']), pid), pid];
  safe(-pid, 'SIGTERM'); // group
  for (const t of targets) safe(t, 'SIGTERM');
  const grace = deps.graceMs ?? 3000;
  const step = Math.min(50, grace);
  for (let waited = 0; waited < grace && targets.some((t) => alive(t)); waited += step) await sleep(step);
  const survivors = targets.filter((t) => alive(t));
  if (survivors.length) safe(-pid, 'SIGKILL');
  for (const t of survivors) safe(t, 'SIGKILL');
  return true;
}

/**
 * Walk up from the project to the nearest node_modules/@remotion/cli (npm workspaces hoist it to the
 * repo root; per-project node_modules may be empty). Returns the absolute remotion-cli.js, which is
 * what node_modules/.bin/remotion (and remotion.cmd on Windows) point at; running it with
 * process.execPath needs no shell on any platform.
 */
export function resolveRemotionCli(projectAbs: string): string {
  let dir = path.resolve(projectAbs);
  for (;;) {
    const cli = path.join(dir, 'node_modules', '@remotion', 'cli', 'remotion-cli.js');
    if (fs.existsSync(cli)) return cli;
    const parent = path.dirname(dir);
    if (parent === dir) throw new Error(`@remotion/cli not found in any node_modules above ${projectAbs}`);
    dir = parent;
  }
}

export function remotionRenderCommand(
  projectAbs: string,
  e: ManifestEntry,
  cli: string = resolveRemotionCli(projectAbs),
): { cmd: string; args: string[]; cwd: string; env: NodeJS.ProcessEnv } {
  const args = [cli, 'render', e.entry, e.composition, e.rawOutput, '--codec=h264'];
  if (e.renderOptions?.concurrency != null) args.push(`--concurrency=${e.renderOptions.concurrency}`);
  if (e.renderOptions?.timeoutMs != null) args.push(`--timeout=${e.renderOptions.timeoutMs}`);
  return { cmd: process.execPath, args, cwd: projectAbs, env: { ...process.env, FORCE_COLOR: '0', NO_COLOR: '1' } };
}
