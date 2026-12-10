import manifest from "../../public/pieces/pieces.json";

/** Screen px per piece unit at <Piece scale={1}> (pieces are stored at 2x this: "scale": 2). */
export const UNIT = 1.5;

export type PieceShadow = { file: string; dx: number; dy: number };

export type PieceInfo = {
  /** public-relative PNG path, e.g. "pieces/pip/front-body.png" */
  file: string;
  /** PNG size in pixels */
  w: number;
  h: number;
  /** PNG pixels per screen pixel (always 2) */
  scale: number;
  /** rotation / attach point, PNG pixels */
  pivot: [number, number];
  /** PNG pixels per piece unit */
  ppu?: number;
  /** where the pivot sits in the group's own frame (piece units), default pose */
  at?: [number, number];
  /** baked shadow silhouette (same box as the piece) and its offset in PNG px */
  shadow?: PieceShadow;
  hidden?: false;
  [extra: string]: unknown;
};

export type HiddenPiece = { hidden: true; [extra: string]: unknown };

type Entry = PieceInfo | HiddenPiece;
const PIECES = manifest as unknown as Record<string, Entry>;

/** Manifest entry for a piece. Throws on an unknown name. Hidden parts come back as { hidden: true }. */
export function getPiece(name: string): PieceInfo | HiddenPiece {
  const p = PIECES[name];
  if (!p) {
    throw new Error(`Unknown piece "${name}" (not in public/pieces/pieces.json)`);
  }
  return p;
}

export function isHidden(p: PieceInfo | HiddenPiece): p is HiddenPiece {
  return p.hidden === true;
}

export function hasPiece(name: string): boolean {
  return name in PIECES;
}

/** The default-pose position of a piece's pivot in its group frame (piece units). */
export function pieceAt(name: string): [number, number] {
  const p = getPiece(name);
  if (isHidden(p)) return [0, 0];
  if (!p.at) throw new Error(`Piece "${name}" has no "at" anchor`);
  return p.at;
}

export function pieceNames(prefix = ""): string[] {
  return Object.keys(PIECES).filter((k) => k.startsWith(prefix));
}
