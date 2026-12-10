import type React from "react";
import type { Segment } from "./timeline";

/** Every scene gets its segment and the frame relative to seg.startFrame (it mounts in <Sequence from={seg.startFrame}>). */
export type SceneProps = { seg: Segment; frame: number };
export type SceneComponent = React.FC<SceneProps>;
