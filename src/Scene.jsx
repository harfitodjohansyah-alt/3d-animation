
import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ThreeCanvas } from "@remotion/three";

export const ThreeScene = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const rotation = frame / 30;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#101020",
      }}
    >
      <ThreeCanvas
        width={width}
        height={height}
      >
        <ambientLight intensity={1} />

        <directionalLight
          position={[3, 3, 5]}
          intensity={2}
        />

        <mesh rotation={[rotation, rotation, 0]}>
          <boxGeometry args={[2, 2, 2]} />
          <meshStandardMaterial color="#ff00aa" />
        </mesh>
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
