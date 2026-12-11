import React from "react";
import { AbsoluteFill } from "remotion";
import { EpisodeScenes, TitleSafe } from "../episode/Episode";
import { Ep04Audio } from "./Audio";
import { SCENES } from "./scenes/registry";
import { SEGMENTS } from "./timeline";

// Ep04 "Safe in the Ark". One <Sequence> per timeline segment (shared EpisodeScenes, src/episode/Episode.tsx);
// the beat's scene component (scenes/registry.ts) draws it with the segment-relative frame.

export type Ep04Props = {
  /** drop the VO (the mix check renders music + SFX alone) */
  muteVo?: boolean;
  /** draw the title-safe box (x 96-1824, y 54-1026) for review stills */
  guides?: boolean;
};

export const Ep04: React.FC<Ep04Props> = ({ muteVo = false, guides = false }) => (
  <AbsoluteFill style={{ background: "#1E2547" }}>
    <EpisodeScenes segments={SEGMENTS} scenes={SCENES} />
    <Ep04Audio muteVo={muteVo} />
    {guides ? <TitleSafe /> : null}
  </AbsoluteFill>
);
