// Beat -> scene component. Ep03 mounts the component registered for a segment's `beat` for every segment of that
// beat (each in its own <Sequence from={seg.startFrame}>).
// Beats 0, T, 1-6: Task 4. Beats 7-12 and E: Task 5 (registered as PlaceholderScene until Task 5 replaces them).
import type { SceneRegistry } from "../../episode/Episode";
import { PlaceholderScene } from "../../episode/PlaceholderScene";
import { B0ColdOpen } from "./B0ColdOpen";
import { B1PeopleChoseWrong } from "./B1PeopleChoseWrong";
import { B2ButNoah } from "./B2ButNoah";
import { B3GodSpeaks } from "./B3GodSpeaks";
import { B4MakeAShip } from "./B4MakeAShip";
import { B5HowBig } from "./B5HowBig";
import { B6TwoOfEvery } from "./B6TwoOfEvery";
import { B7Building } from "./B7Building";
import { B8DryLand } from "./B8DryLand";
import { B9ComeIn } from "./B9ComeIn";
import { B10Ready } from "./B10Ready";
import { B11BigIdea } from "./B11BigIdea";
import { B12Recap } from "./B12Recap";
import { EndCard } from "./EndCard";
import { TitleCard } from "./TitleCard";

export const SCENES: SceneRegistry = {
  "0": B0ColdOpen,
  T: TitleCard,
  "1": B1PeopleChoseWrong,
  "2": B2ButNoah,
  "3": B3GodSpeaks,
  "4": B4MakeAShip,
  "5": B5HowBig,
  "6": B6TwoOfEvery,
  // ---- beats 7-E (Task 5)
  "7": B7Building,
  "8": B8DryLand,
  "9": B9ComeIn,
  "10": B10Ready,
  "11": B11BigIdea,
  "12": B12Recap,
  E: EndCard,
};
