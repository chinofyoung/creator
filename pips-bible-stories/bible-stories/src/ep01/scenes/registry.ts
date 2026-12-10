// Beat -> scene component. Ep01 mounts the component registered for a segment's `beat` for every
// segment of that beat (each in its own <Sequence from={seg.startFrame}>). A beat with no entry
// falls back to PlaceholderScene (src/episode/PlaceholderScene.tsx, prints the segment id).
//
// Task 7 owns beats 0, T, 1-5; Task 8 owns 6-11 and E.
import type { SceneRegistry } from "../../episode/Episode";
import { B0ColdOpen } from "./B0ColdOpen";
import { B1Before } from "./B1Before";
import { B2Day1 } from "./B2Day1";
import { B3Day2 } from "./B3Day2";
import { B4Day3 } from "./B4Day3";
import { B5Day4 } from "./B5Day4";
import { B6Day5 } from "./B6Day5";
import { B7Day6Animals } from "./B7Day6Animals";
import { B8Day6People } from "./B8Day6People";
import { B9Day7 } from "./B9Day7";
import { B10BigIdea } from "./B10BigIdea";
import { B11Recap } from "./B11Recap";
import { EndCard } from "./EndCard";
import { TitleCard } from "./TitleCard";

export const SCENES: SceneRegistry = {
  "0": B0ColdOpen,
  T: TitleCard,
  "1": B1Before,
  "2": B2Day1,
  "3": B3Day2,
  "4": B4Day3,
  "5": B5Day4,
  "6": B6Day5,
  "7": B7Day6Animals,
  "8": B8Day6People,
  "9": B9Day7,
  "10": B10BigIdea,
  "11": B11Recap,
  E: EndCard,
};
