import React from 'react';
import { Composition } from 'remotion';
import { CorteizVideo } from './CorteizVideo';
import { VIDEO } from './theme';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="CorteizVideo"
        component={CorteizVideo}
        durationInFrames={VIDEO.totalFrames}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
      />
    </>
  );
};
