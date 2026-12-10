import React from "react";
import { AbsoluteFill } from "remotion";

export const Placeholder: React.FC = () => (
  <AbsoluteFill
    style={{
      backgroundColor: "#F6E7C8",
      justifyContent: "center",
      alignItems: "center",
      fontFamily: "Georgia, serif",
      fontSize: 120,
      color: "#5a3e22",
    }}
  >
    Pip's Bible Stories
  </AbsoluteFill>
);
