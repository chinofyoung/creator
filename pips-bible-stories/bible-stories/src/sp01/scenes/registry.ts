// Beat -> scene component. Sp01 mounts the component registered for a segment's `beat` for every segment of that
// beat (each in its own <Sequence from={seg.startFrame}>).
// Beats 0, T, 1-6: Task 4. Beats 7-11 and E: Task 5 (registered as PlaceholderScene until Task 5 replaces them;
// only Task 5 edits the entries in its block). Split: src/sp01/SPLIT.md.
import type { SceneRegistry } from "../../episode/Episode";
import { PlaceholderScene } from "../../episode/PlaceholderScene";
import { B0ColdOpen } from "./B0ColdOpen";
import { B1Promise } from "./B1Promise";
import { B2Journey } from "./B2Journey";
import { B3NoRoom } from "./B3NoRoom";
import { B4Shepherds } from "./B4Shepherds";
import { B5Angel } from "./B5Angel";
import { B6Host } from "./B6Host";
import { TitleCard } from "./TitleCard";
// Task 5 (beats 7-E)
import { B7Hurry } from "./B7Hurry";
import { B8Told } from "./B8Told";
import { B9Praising } from "./B9Praising";
import { B10BigIdea } from "./B10BigIdea";
import { B11Recap } from "./B11Recap";
import { EndCard } from "./EndCard";

export const SCENES: SceneRegistry = {
  // ---- beats 0-6 (Task 4)
  "0": B0ColdOpen,
  T: TitleCard,
  "1": B1Promise,
  "2": B2Journey,
  "3": B3NoRoom,
  "4": B4Shepherds,
  "5": B5Angel,
  "6": B6Host,
  // ---- beats 7-E (Task 5)
  "7": B7Hurry,
  "8": B8Told,
  "9": B9Praising,
  "10": B10BigIdea,
  "11": B11Recap,
  E: EndCard,
};
