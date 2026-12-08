import type { Runner } from './proc';

export type LoudnormMeasure = {
  input_i: string;
  input_tp: string;
  input_lra: string;
  input_thresh: string;
  target_offset: string;
  normalization_type: 'dynamic' | 'linear';
};

export function parseLoudnormJson(stderr: string): LoudnormMeasure {
  const blocks = stderr.match(/\{[^{}]*\}/g);
  if (!blocks) throw new Error('loudnorm JSON block not found');
  const j = JSON.parse(blocks[blocks.length - 1]) as Record<string, string>;
  for (const k of ['input_i', 'input_tp', 'input_lra', 'input_thresh', 'target_offset', 'normalization_type']) {
    if (j[k] == null) throw new Error(`loudnorm JSON missing ${k}`);
  }
  return {
    input_i: j.input_i,
    input_tp: j.input_tp,
    input_lra: j.input_lra,
    input_thresh: j.input_thresh,
    target_offset: j.target_offset,
    normalization_type: j.normalization_type === 'linear' ? 'linear' : 'dynamic',
  };
}

export function parseEbur128(stderr: string): { lufs: number; dbtp: number; lra: number | null } {
  const i = stderr.lastIndexOf('Summary:');
  if (i < 0) throw new Error('ebur128 Summary not found');
  const s = stderr.slice(i);
  const lufs = s.match(/^\s*I:\s+(-?\d+(?:\.\d+)?)\s+LUFS/m);
  const peak = s.match(/^\s*Peak:\s+(-?\d+(?:\.\d+)?)\s+dBFS/m);
  const lra = s.match(/^\s*LRA:\s+(-?\d+(?:\.\d+)?)\s+LU/m);
  if (!lufs || !peak) throw new Error('ebur128 Summary missing integrated loudness or true peak');
  return { lufs: Number(lufs[1]), dbtp: Number(peak[1]), lra: lra ? Number(lra[1]) : null };
}

export async function probeFrames(file: string, run: Runner): Promise<{ frames: number; fps: number }> {
  const r = await run('ffprobe', [
    '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=nb_frames,r_frame_rate', '-of', 'json', file,
  ]);
  if (r.code !== 0) throw new Error(`ffprobe failed: ${r.stderr.trim().slice(0, 200)}`);
  const s = (JSON.parse(r.stdout) as { streams?: { nb_frames?: string; r_frame_rate?: string }[] }).streams?.[0];
  if (!s) throw new Error('ffprobe found no video stream');
  const [n, d] = String(s.r_frame_rate ?? '').split('/').map(Number);
  const fps = d === undefined ? n : n / d;
  const frames = Number(s.nb_frames);
  if (!Number.isFinite(fps) || fps <= 0 || !Number.isFinite(frames) || frames <= 0) {
    throw new Error('ffprobe returned unusable frame data');
  }
  return { frames, fps };
}

export function trimSeconds(frames: number, fps: number): string {
  return (frames / fps).toFixed(4);
}

export function analyzeArgs(input: string, trim: string, filter: string): string[] {
  return ['-hide_banner', '-nostats', '-i', input, '-t', trim, '-vn', '-af', filter, '-f', 'null', '-'];
}

export function loudnormFilter(o: { I: string; TP: string; m?: LoudnormMeasure; linear?: boolean; json?: boolean }): string {
  let f = `loudnorm=I=${o.I}:TP=${o.TP}:LRA=11`;
  if (o.m) {
    f += `:measured_I=${o.m.input_i}:measured_TP=${o.m.input_tp}:measured_LRA=${o.m.input_lra}` +
      `:measured_thresh=${o.m.input_thresh}:offset=${o.m.target_offset}`;
  }
  if (o.linear) f += ':linear=true';
  if (o.json) f += ':print_format=json';
  return f;
}

export function finalArgs(o: { input: string; output: string; trim: string; audioFilter: string; faststart: boolean }): string[] {
  return [
    '-y', '-hide_banner', '-nostats', '-i', o.input, '-c:v', 'copy', '-af', o.audioFilter,
    '-c:a', 'aac', '-b:a', '192k', '-ar', '48000',
    ...(o.faststart ? ['-movflags', '+faststart'] : []),
    '-t', o.trim, o.output,
  ];
}

export function ebur128Args(file: string): string[] {
  return ['-hide_banner', '-nostats', '-i', file, '-af', 'ebur128=peak=true', '-f', 'null', '-'];
}

export function previewArgs(input: string, output: string, kind: 'small720' | 'phone480'): string[] {
  if (kind === 'small720') {
    return ['-y', '-i', input, '-c:v', 'libx264', '-crf', '30', '-vf', 'scale=720:-2', '-c:a', 'aac', '-b:a', '96k', output];
  }
  return [
    '-y', '-i', input, '-c:v', 'libx264', '-crf', '30', '-maxrate', '380k', '-bufsize', '760k',
    '-vf', 'scale=-2:480', '-c:a', 'aac', '-b:a', '64k', '-movflags', '+faststart', output,
  ];
}
