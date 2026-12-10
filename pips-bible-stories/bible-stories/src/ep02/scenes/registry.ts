// Beat -> scene component. Ep02 mounts the component registered for a segment's `beat` for every segment of that
// beat (each in its own <Sequence from={seg.startFrame}>). Every Ep02 beat has its scene.
import type { SceneRegistry } from "../../episode/Episode";
import { B0ColdOpen } from "./B0ColdOpen";
import { B1DustAndBreath } from "./B1DustAndBreath";
import { B2Garden } from "./B2Garden";
import { B3OneRule } from "./B3OneRule";
import { B4NamingAnimals } from "./B4NamingAnimals";
import { B5Eve } from "./B5Eve";
import { B6Serpent } from "./B6Serpent";
import { B7Choice } from "./B7Choice";
import { B8WhereAreYou } from "./B8WhereAreYou";
import { B9Promise } from "./B9Promise";
import { B10GodStillCares } from "./B10GodStillCares";
import { B11BigIdea } from "./B11BigIdea";
import { B12Recap } from "./B12Recap";
import { EndCard } from "./EndCard";
import { TitleCard } from "./TitleCard";

export const SCENES: SceneRegistry = {
  "0": B0ColdOpen,
  T: TitleCard,
  "1": B1DustAndBreath,
  "2": B2Garden,
  "3": B3OneRule,
  "4": B4NamingAnimals,
  "5": B5Eve,
  "6": B6Serpent,
  "7": B7Choice,
  "8": B8WhereAreYou,
  "9": B9Promise,
  "10": B10GodStillCares,
  "11": B11BigIdea,
  "12": B12Recap,
  E: EndCard,
};
