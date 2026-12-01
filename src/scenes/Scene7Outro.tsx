import React from 'react';
import { useCurrentFrame, interpolate, spring } from 'remotion';
import { VIDEO_FPS, COLORS } from '../constants';
import { fullScreen, safeZone, headingStyle, monoStyle } from '../styles';
import { TechGrid } from '../components/TechGrid';

export const Scene7Outro: React.FC = () => {
  const frame = useCurrentFrame();

  const logoScale = spring({
    frame,
    fps: VIDEO_FPS,
    config: { damping: 20, stiffness: 350, mass: 0.5 },
  });

  const logoOpacity = interpolate(frame, [0, 6], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const pulseScale = interpolate(
    frame % 30,
    [0, 15, 30],
    [1, 1.02, 1],
  );

  const ctaOpacity = interpolate(frame, [20, 28], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const ctaY = interpolate(frame, [20, 30], [30, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const flickerOpacity = interpolate(
    frame % 60,
    [0, 28, 30, 58, 60],
    [1, 1, 0.7, 0.7, 1],
  );

  return (
    <div style={fullScreen}>
      <TechGrid />

      <div
        style={{
          ...safeZone,
          justifyContent: 'center',
          alignItems: 'center',
          gap: 40,
        }}
      >
        {/* Pulsing CRTZ */}
        <div
          style={{
            ...headingStyle,
            fontSize: 200,
            opacity: logoOpacity * flickerOpacity,
            transform: `scale(${logoScale * pulseScale})`,
          }}
        >
          CRTZ
        </div>

        {/* Yellow underline */}
        <div
          style={{
            width: 320,
            height: 6,
            backgroundColor: COLORS.accentYellow,
            opacity: logoOpacity,
          }}
        />

        {/* CTA */}
        <div
          style={{
            opacity: ctaOpacity,
            transform: `translateY(${ctaY}px)`,
            textAlign: 'center',
          }}
        >
          <div
            style={{
              ...monoStyle,
              fontSize: 28,
              color: COLORS.accentYellow,
              border: `3px solid ${COLORS.accentYellow}`,
              padding: '16px 48px',
              display: 'inline-block',
            }}
          >
            @CORTEIZ
          </div>

          <div
            style={{
              ...monoStyle,
              fontSize: 20,
              color: COLORS.accentGreen,
              marginTop: 24,
            }}
          >
            RULES THE CULTURE //
          </div>
        </div>
      </div>
    </div>
  );
};
