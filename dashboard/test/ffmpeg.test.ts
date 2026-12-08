import { describe, expect, test } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import {
  analyzeArgs, ebur128Args, finalArgs, loudnormFilter, parseEbur128, parseLoudnormJson, previewArgs, probeFrames, trimSeconds,
} from '@/lib/render/ffmpeg';
import os from 'node:os';
import { remotionRenderCommand, resolveRemotionCli } from '@/lib/render/proc';
import type { ManifestEntry } from '@/lib/types';
import type { Runner } from '@/lib/render/proc';

const fx = (n: string) => fs.readFileSync(path.join(__dirname, '../fixtures/ffmpeg', n), 'utf8');
const entryLF: ManifestEntry = {
  id: 'weird-history/longform/01', niche: 'weird-history', season: 'longform', number: 1, title: 'Poyais',
  composition: 'LF01', entry: 'src/longform/index.ts', rawOutput: 'out/lf01-poyais.mp4', deliveredFolder: 'x',
  renderOptions: { concurrency: 4, timeoutMs: 120000 },
};

test('parseLoudnormJson', () => {
  expect(parseLoudnormJson(fx('loudnorm-pass1.txt'))).toMatchObject({ input_i: '-21.40', target_offset: '1.00', normalization_type: 'dynamic' });
  expect(parseLoudnormJson(fx('loudnorm-pass2-linear.txt')).normalization_type).toBe('linear');
  expect(() => parseLoudnormJson('nothing here')).toThrow();
});
test('parseEbur128', () => {
  expect(parseEbur128(fx('ebur128-ok.txt'))).toEqual({ lufs: -13.6, dbtp: -1.2, lra: 2.4 });
  expect(parseEbur128(fx('ebur128-hot.txt')).dbtp).toBe(-0.9);
  expect(() => parseEbur128('no summary')).toThrow();
});
test('trimSeconds', () => expect(trimSeconds(1906, 30)).toBe('63.5333'));
test('remotionRenderCommand', () => {
  const c = remotionRenderCommand('/p', entryLF, '/p/cli.js');
  expect(c.args.slice(1)).toEqual(['render', 'src/longform/index.ts', 'LF01', 'out/lf01-poyais.mp4', '--codec=h264', '--concurrency=4', '--timeout=120000']);
  expect(c.cmd).toBe(process.execPath);
  expect(c.cwd).toBe('/p');
  expect(c.env.NO_COLOR).toBe('1');
  const bare = remotionRenderCommand('/p', { ...entryLF, renderOptions: undefined }, '/p/cli.js');
  expect(bare.args).not.toContain('--concurrency=4');
});
test('arg builders', () => {
  expect(previewArgs('a', 'b', 'phone480')).toContain('scale=-2:480');
  expect(previewArgs('a', 'b', 'small720')).toContain('scale=720:-2');
  expect(analyzeArgs('i', '1.0000', 'f')).toEqual(['-hide_banner', '-nostats', '-i', 'i', '-t', '1.0000', '-vn', '-af', 'f', '-f', 'null', '-']);
  expect(ebur128Args('x').slice(-5)).toEqual(['-af', 'ebur128=peak=true', '-f', 'null', '-']);
  expect(finalArgs({ input: 'a', output: 'b', trim: '1', audioFilter: 'f', faststart: true }))
    .toEqual(['-y', '-hide_banner', '-nostats', '-i', 'a', '-c:v', 'copy', '-af', 'f', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', '-t', '1', 'b']);
  expect(loudnormFilter({ I: '-14', TP: '-1.8', json: true })).toBe('loudnorm=I=-14:TP=-1.8:LRA=11:print_format=json');
});
test('probeFrames evaluates r_frame_rate', async () => {
  const run: Runner = async () => ({ code: 0, signal: null, stderr: '', stdout: JSON.stringify({ streams: [{ nb_frames: '1906', r_frame_rate: '30/1' }] }) });
  expect(await probeFrames('f.mp4', run)).toEqual({ frames: 1906, fps: 30 });
  const ntsc: Runner = async () => ({ code: 0, signal: null, stderr: '', stdout: JSON.stringify({ streams: [{ nb_frames: '10', r_frame_rate: '30000/1001' }] }) });
  expect((await probeFrames('f.mp4', ntsc)).fps).toBeCloseTo(29.97, 2);
});

test('resolveRemotionCli walks up to the nearest hoisted node_modules, not <project>/node_modules', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'rcli-'));
  const proj = path.join(root, 'niche', 'proj');
  fs.mkdirSync(path.join(proj, 'node_modules', '.cache'), { recursive: true }); // empty per-project node_modules
  expect(() => resolveRemotionCli(proj)).toThrow(/not found/);
  const cli = path.join(root, 'node_modules', '@remotion', 'cli', 'remotion-cli.js');
  fs.mkdirSync(path.dirname(cli), { recursive: true });
  fs.writeFileSync(cli, '');
  expect(resolveRemotionCli(proj)).toBe(cli);
  expect(remotionRenderCommand(proj, entryLF).args[0]).toBe(cli);
  const nearer = path.join(root, 'niche', 'node_modules', '@remotion', 'cli', 'remotion-cli.js');
  fs.mkdirSync(path.dirname(nearer), { recursive: true });
  fs.writeFileSync(nearer, '');
  expect(resolveRemotionCli(proj)).toBe(nearer);
  fs.rmSync(root, { recursive: true, force: true });
});
