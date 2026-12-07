
import React from "react";
import { registerRoot, Composition } from "remotion";
import { ThreeScene } from "./Scene";

const RemotionRoot = () => (
  <>
    <Composition
      id="MainComposition"
      component={ThreeScene}
      durationInFrames={300}
      fps={30}
      width={1080}
      height={1920}
    />
  </>
);

registerRoot(RemotionRoot);
