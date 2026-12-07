
import React from "react";
import {Composition} from "remotion";
import {ThreeScene} from "./Scene";

export const RemotionRoot = () => {
  return (
    <Composition
      id="MainComposition"
      component={ThreeScene}
      durationInFrames={300}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
