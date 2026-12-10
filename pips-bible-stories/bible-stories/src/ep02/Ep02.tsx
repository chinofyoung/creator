import React from "react";
import { AbsoluteFill } from "remotion";
import { EpisodeScenes, TitleSafe } from "../episode/Episode";
import { Ep02Audio } from "./Audio";
import { ProbeContext } from "./scenes/common";
import { SCENES } from "./scenes/registry";
import { SEGMENTS } from "./timeline";

// Ep02 "The Very First Garden". One <Sequence> per timeline segment (shared EpisodeScenes, src/episode/Episode.tsx);
// the beat's scene component (scenes/registry.ts) draws it with the segment-relative frame.

export type Ep02Props = {
  /** drop the VO (the mix check renders music + SFX alone) */
  muteVo?: boolean;
  /** draw the title-safe box (x 96-1824, y 54-1026) for review stills */
  guides?: boolean;
  /** REVIEW ONLY: draw a magenta bar on every person's collarbone cut line, in the person's layer. Rendered
   *  against the same frame without it, any changed pixel means a cut line is visible (modesty check). */
  probe?: boolean;
};

export const Ep02: React.FC<Ep02Props> = ({ muteVo = false, guides = false, probe = false }) => (
  <AbsoluteFill style={{ background: "#1E2547" }}>
    <ProbeContext.Provider value={probe}>
      <EpisodeScenes segments={SEGMENTS} scenes={SCENES} />
    </ProbeContext.Provider>
    <Ep02Audio muteVo={muteVo} />
    {guides ? <TitleSafe /> : null}
  </AbsoluteFill>
);
