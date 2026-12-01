import React from 'react';
import { Series } from 'remotion';
import { SCENES } from './theme';
import { Scene1Hook } from './scenes/Scene1Hook';

export const CorteizVideo: React.FC = () => {
  return (
    <Series>
      <Series.Sequence durationInFrames={SCENES.s1.duration}>
        <Scene1Hook />
      </Series.Sequence>
      <Series.Sequence durationInFrames={SCENES.s2.duration}>
        <Placeholder label="SCENE 2 — RÈGLE 1 : CRTZ.XYZ" />
      </Series.Sequence>
      <Series.Sequence durationInFrames={SCENES.s3.duration}>
        <Placeholder label="SCENE 3 — RÈGLE 2 : RADAR GPS" />
      </Series.Sequence>
      <Series.Sequence durationInFrames={SCENES.s4.duration}>
        <Placeholder label="SCENE 4 — RÈGLE 3 : BOLO EXCHANGE" />
      </Series.Sequence>
      <Series.Sequence durationInFrames={SCENES.s5.duration}>
        <Placeholder label="SCENE 5 — FINAL" />
      </Series.Sequence>
    </Series>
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
