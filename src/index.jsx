
import React from "react";
import {registerRoot} from "remotion";
import {Composition} from "remotion";
import {ThreeScene} from "./Scene";

const RemotionRoot = () => (
  <>
    <Composition
      id="MainComposition"
      component={ThreeScene}
      durationInFrames={300}
      fps={30}
      width={1920}
      height={1080}
    />
  </>
);

registerRoot(RemotionRoot);
