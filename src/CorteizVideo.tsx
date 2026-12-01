import React from 'react';
import { AbsoluteFill, Audio, Series, Sequence, staticFile, useCurrentFrame, interpolate } from 'remotion';
import { SCENES, VIDEO } from './theme';
import { Scene1Hook } from './scenes/Scene1Hook';
import { Scene2Rule1 } from './scenes/Scene2Rule1';
import { Scene3Rule2 } from './scenes/Scene3Rule2';
import { Scene4Rule3 } from './scenes/Scene4Rule3';

const Voiceover: React.FC = () => {
  const frame = useCurrentFrame();
  const volume = interpolate(
    frame,
    [0, 8],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );
  return <Audio src={staticFile('voiceover.mp3')} volume={volume} />;
};

const BeatTrack: React.FC = () => {
  const frame = useCurrentFrame();
  const volume = interpolate(
    frame,
    [0, 15, VIDEO.totalFrames - 30, VIDEO.totalFrames],
    [0, 0.18, 0.18, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );
  return <Audio src={staticFile('crtz-beat.mp3')} volume={volume} />;
};

export const CorteizVideo: React.FC = () => {
  return (
    <AbsoluteFill>
      <Sequence from={0} durationInFrames={VIDEO.totalFrames} layout="none">
        <Voiceover />
      </Sequence>
      <Sequence from={0} durationInFrames={VIDEO.totalFrames} layout="none">
        <BeatTrack />
      </Sequence>

      <Series>
        <Series.Sequence durationInFrames={SCENES.s1.duration}>
          <Scene1Hook />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENES.s2.duration}>
          <Scene2Rule1 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENES.s3.duration}>
          <Scene3Rule2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENES.s4.duration}>
          <Scene4Rule3 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENES.s5.duration}>
          <Placeholder label="SCENE 5 — FINAL" />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};

const Placeholder: React.FC<{ label: string }> = ({ label }) => (
  <div
    style={{
      width: 1080,
      height: 1920,
      backgroundColor: '#0B0B0C',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
    }}
  >
    <div
      style={{
        fontFamily: '"Courier New", monospace',
        fontSize: 32,
        color: '#4D7C0F',
        border: '2px dashed #4D7C0F',
        padding: '20px 40px',
        textAlign: 'center',
      }}
    >
      {label}
    </div>
  </div>
);
