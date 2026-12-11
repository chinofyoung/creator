// Beat -> scene component. Ep04 mounts the component registered for a segment's `beat` for every segment of that
// beat (each in its own <Sequence from={seg.startFrame}>).
// Beats 0, T, 1-6: Task 4. Beats 7-12 and E: Task 5.
import type { SceneRegistry } from "../../episode/Episode";
import { B0ColdOpen } from "./B0ColdOpen";
import { B1IntoTheArk } from "./B1IntoTheArk";
import { B2DoorShut } from "./B2DoorShut";
import { B3RainComes } from "./B3RainComes";
import { B4SafeInside } from "./B4SafeInside";
import { B5WasNoahScared } from "./B5WasNoahScared";
import { B6GodRemembered } from "./B6GodRemembered";
import { TitleCard } from "./TitleCard";
// ---- beats 7-E (Task 5)
import { B7Wind } from "./B7Wind";
import { B8Window } from "./B8Window";
import { B9OliveLeaf } from "./B9OliveLeaf";
import { B10GoOut } from "./B10GoOut";
import { B11BigIdea } from "./B11BigIdea";
import { B12Recap } from "./B12Recap";
import { EndCard } from "./EndCard";

export const SCENES: SceneRegistry = {
  "0": B0ColdOpen,
  T: TitleCard,
  "1": B1IntoTheArk,
  "2": B2DoorShut,
  "3": B3RainComes,
  "4": B4SafeInside,
  "5": B5WasNoahScared,
  "6": B6GodRemembered,
  // ---- beats 7-E (Task 5)
  "7": B7Wind,
  "8": B8Window,
  "9": B9OliveLeaf,
  "10": B10GoOut,
  "11": B11BigIdea,
  "12": B12Recap,
  E: EndCard,
};
