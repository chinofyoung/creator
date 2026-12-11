import React from "react";
import { AbsoluteFill } from "remotion";
import { EpisodeScenes, TitleSafe } from "../episode/Episode";
import { Sp01Audio } from "./Audio";
import { SCENES } from "./scenes/registry";
import { SEGMENTS } from "./timeline";

// sp01 "The Very First Christmas" (Luke 2:1-20). One <Sequence> per timeline segment (shared EpisodeScenes,
// src/episode/Episode.tsx); the beat's scene component (scenes/registry.ts) draws it with the segment-relative frame.

export type Sp01Props = {
  /** drop the VO (the mix check renders music + SFX alone) */
  muteVo?: boolean;
  /** draw the title-safe box (x 96-1824, y 54-1026) for review stills */
  guides?: boolean;
};

export const Sp01: React.FC<Sp01Props> = ({ muteVo = false, guides = false }) => (
  <AbsoluteFill style={{ background: "#1B2346" }}>
    <EpisodeScenes segments={SEGMENTS} scenes={SCENES} />
    <Sp01Audio muteVo={muteVo} />
    {guides ? <TitleSafe /> : null}
  </AbsoluteFill>
);
