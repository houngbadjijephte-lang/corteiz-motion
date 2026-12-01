import React from 'react';
import { Series } from 'remotion';
import { Scene1Intro } from './scenes/Scene1Intro';
import { Scene2Brand } from './scenes/Scene2Brand';
import { Scene3Product } from './scenes/Scene3Product';
import { Scene4Hype } from './scenes/Scene4Hype';
import { Scene5Community } from './scenes/Scene5Community';
import { Scene6Manifesto } from './scenes/Scene6Manifesto';
import { Scene7Outro } from './scenes/Scene7Outro';

export const CRTZVideo: React.FC = () => {
  return (
    <Series>
      <Series.Sequence durationInFrames={120}>{/* 4s */}
        <Scene1Intro />
      </Series.Sequence>
      <Series.Sequence durationInFrames={120}>{/* 4s */}
        <Scene2Brand />
      </Series.Sequence>
      <Series.Sequence durationInFrames={120}>{/* 4s */}
        <Scene3Product />
      </Series.Sequence>
      <Series.Sequence durationInFrames={120}>{/* 4s */}
        <Scene4Hype />
      </Series.Sequence>
      <Series.Sequence durationInFrames={120}>{/* 4s */}
        <Scene5Community />
      </Series.Sequence>
      <Series.Sequence durationInFrames={120}>{/* 4s */}
        <Scene6Manifesto />
      </Series.Sequence>
      <Series.Sequence durationInFrames={120}>{/* 4s */}
        <Scene7Outro />
      </Series.Sequence>
    </Series>
  );
};
