import { describe, expect, test } from 'vitest';
import { spawn } from 'node:child_process';
import { descendantsFromPs, isAlive, killTree, runProcess } from '@/lib/render/proc';

describe('killTree pid validation', () => {
  test.each([0, 1, -5, NaN, 1.5, Infinity])('pid %s is a no-op returning false', async (pid) => {
    const calls: unknown[] = [];
    const r = await killTree(pid, {
      platform: 'linux', exec: async (...a) => { calls.push(a); return ''; }, kill: (...a) => { calls.push(a); }, sleep: async () => {},
    });
    const w = await killTree(pid, { platform: 'win32', exec: async (...a) => { calls.push(a); return ''; } });
    expect([r, w, calls]).toEqual([false, false, []]);
  });
  test('returns early once processes are gone (no full grace sleep)', async () => {
    let slept = 0;
    const r = await killTree(100, { platform: 'linux', exec: async () => '', kill: () => {}, alive: () => false, sleep: async (ms) => { slept += ms; } });
    expect(r).toBe(true);
    expect(slept).toBe(0);
  });
  test('polls while alive, then SIGKILLs after grace', async () => {
    let slept = 0;
    const sent: string[] = [];
    await killTree(100, { platform: 'linux', exec: async () => '', kill: (_p, s) => { sent.push(String(s)); }, alive: () => true, sleep: async (ms) => { slept += ms; }, graceMs: 200 });
    expect(slept).toBe(200);
    expect(sent).toContain('SIGKILL');
  });
});

describe('killTree command selection (injected platform)', () => {
  test('win32 uses taskkill /PID n /T /F and nothing else', async () => {
    const calls: [string, string[]][] = [];
    const kills: number[] = [];
    await killTree(4242, { platform: 'win32', exec: async (c, a) => { calls.push([c, a]); return ''; }, kill: (p) => { kills.push(p); } });
    expect(calls).toEqual([['taskkill', ['/PID', '4242', '/T', '/F']]]);
    expect(kills).toEqual([]);
  });
  test('posix signals the process group and descendants, then SIGKILLs survivors', async () => {
    const sent: [number, string | number][] = [];
    const ps = '  1 0\n 100 1\n 101 100\n 102 101\n 200 1\n';
    await killTree(100, {
      platform: 'linux',
      exec: async () => ps,
      kill: (p, s) => { sent.push([p, s]); },
      alive: (p) => p === 102,
      sleep: async () => {},
    });
    expect(sent).toContainEqual([-100, 'SIGTERM']);
    for (const p of [100, 101, 102]) expect(sent).toContainEqual([p, 'SIGTERM']);
    expect(sent.some(([p]) => p === 200)).toBe(false);
    expect(sent).toContainEqual([102, 'SIGKILL']);
    expect(sent).not.toContainEqual([101, 'SIGKILL']);
  });
  test('descendantsFromPs is recursive and ignores junk', () => {
    expect(descendantsFromPs('1 0\n10 1\n11 10\n12 11\nbad line\n', 10).sort()).toEqual([11, 12]);
  });
});

describe.skipIf(process.platform === 'win32')('real process tree', () => {
  test('runProcess splits lines on \\r and \\n', async () => {
    const lines: string[] = [];
    const r = await runProcess(process.execPath, ['-e', 'process.stdout.write("a\\rb\\nc\\r\\nd")'], { onLine: (l) => lines.push(l) });
    expect(r.code).toBe(0);
    expect(lines).toEqual(['a', 'b', 'c', 'd']);
  });
  test('killTree kills a child and its detached grandchild', async () => {
    const grand = 'setInterval(()=>{},1e3)';
    const parent = `const {spawn}=require("child_process");const g=spawn(process.execPath,["-e",${JSON.stringify(grand)}],{detached:true,stdio:"ignore"});console.log(g.pid);setInterval(()=>{},1e3)`;
    const child = spawn(process.execPath, ['-e', parent], { stdio: ['ignore', 'pipe', 'ignore'] });
    const grandPid = await new Promise<number>((res) => child.stdout.once('data', (d) => res(Number(String(d).trim()))));
    expect(isAlive(child.pid!)).toBe(true);
    expect(isAlive(grandPid)).toBe(true);
    const closed = new Promise((r) => child.on('close', r));
    await killTree(child.pid!, { graceMs: 200 });
    await closed;
    await new Promise((r) => setTimeout(r, 100));
    expect(isAlive(child.pid!)).toBe(false);
    expect(isAlive(grandPid)).toBe(false);
  });
});
