import React from 'react';
import { useCurrentFrame, interpolate, spring } from 'remotion';
import { VIDEO_FPS, COLORS } from '../constants';
import { fullScreen, safeZone, headingStyle } from '../styles';
import { TechGrid } from '../components/TechGrid';
import { MilitaryTag } from '../components/MilitaryTag';

export const Scene1Intro: React.FC = () => {
  const frame = useCurrentFrame();

  const logoScale = spring({
    frame,
    fps: VIDEO_FPS,
    config: { damping: 25, stiffness: 400, mass: 0.5 },
  });

  const logoOpacity = interpolate(frame, [0, 4], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const lineWidth = interpolate(frame, [8, 20], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const subtitleY = interpolate(frame, [15, 25], [40, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const subtitleOpacity = interpolate(frame, [15, 22], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const flashOpacity = interpolate(frame, [0, 3, 6], [0.6, 0, 0], {
    extrapolateRight: 'clamp',
  });

  return (
    <div style={fullScreen}>
      <TechGrid />

      {/* Flash on entry */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: COLORS.accentYellow,
          opacity: flashOpacity,
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          ...safeZone,
          justifyContent: 'center',
          alignItems: 'center',
          gap: 30,
        }}
      >
        {/* CRTZ Logo Text */}
        <div
          style={{
            ...headingStyle,
            fontSize: 180,
            letterSpacing: '-0.05em',
            opacity: logoOpacity,
            transform: `scale(${logoScale})`,
          }}
        >
          CRTZ
        </div>

        {/* Accent line */}
        <div
          style={{
            width: `${lineWidth}%`,
            height: 4,
            backgroundColor: COLORS.accentYellow,
          }}
        />

        {/* Subtitle */}
        <div
          style={{
            opacity: subtitleOpacity,
            transform: `translateY(${subtitleY}px)`,
          }}
        >
          <MilitaryTag text="RULES THE CULTURE" color={COLORS.accentGreen} />
        </div>
      </div>
    </div>
  );
};
