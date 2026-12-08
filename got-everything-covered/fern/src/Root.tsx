import React from "react";
import { Composition } from "remotion";
import { CharacterSheet } from "./CharacterSheet";
import { CastVertical } from "./CastVertical";
import { BiscuitSheet } from "./BiscuitSheet";
import { Ep01Onions, EP01_TOTAL_FRAMES } from "./episodes/ep01/Ep01Onions";
import { Ep02RecordedVoice, EP02_TOTAL_FRAMES } from "./episodes/ep02/Ep02RecordedVoice";
import { Ep03BrainFreeze, EP03_TOTAL_FRAMES } from "./episodes/ep03/Ep03BrainFreeze";
import { Ep04WrinklyFingers, EP04_TOTAL_FRAMES } from "./episodes/ep04/Ep04WrinklyFingers";
import { Ep05Cats, EP05_TOTAL_FRAMES } from "./episodes/ep05/Ep05Cats";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="CharacterSheet"
        component={CharacterSheet}
        durationInFrames={120}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="CastVertical"
        component={CastVertical}
        durationInFrames={120}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BiscuitSheet"
        component={BiscuitSheet}
        durationInFrames={60}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep01Onions"
        component={Ep01Onions}
        durationInFrames={EP01_TOTAL_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep02RecordedVoice"
        component={Ep02RecordedVoice}
        durationInFrames={EP02_TOTAL_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep03BrainFreeze"
        component={Ep03BrainFreeze}
        durationInFrames={EP03_TOTAL_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep04WrinklyFingers"
        component={Ep04WrinklyFingers}
        durationInFrames={EP04_TOTAL_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep05Cats"
        component={Ep05Cats}
        durationInFrames={EP05_TOTAL_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
