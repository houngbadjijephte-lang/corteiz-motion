import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { COLORS } from '../constants';
import { fullScreen, safeZone, headingStyle, monoStyle } from '../styles';
import { TechGrid } from '../components/TechGrid';

const LINES = [
  'WE DON\'T FOLLOW',
  'TRENDS.',
  'WE BURN',
  'THEM.',
];

export const Scene6Manifesto: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <div style={fullScreen}>
      <TechGrid />
      <div
        style={{
          ...safeZone,
          justifyContent: 'center',
          gap: 20,
        }}
      >
        {LINES.map((line, i) => {
          const delay = i * 12;
          const opacity = interpolate(frame - delay, [0, 6], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const x = interpolate(frame - delay, [0, 8], [i % 2 === 0 ? -120 : 120, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });

          const isAccent = line === 'TRENDS.' || line === 'THEM.';

          return (
            <div
              key={i}
              style={{
                opacity,
                transform: `translateX(${x}px)`,
              }}
            >
              <div
                style={{
                  ...headingStyle,
                  fontSize: isAccent ? 110 : 72,
                  color: isAccent ? COLORS.accentYellow : COLORS.textPrimary,
                }}
              >
                {line}
              </div>
            </div>
          );
        })}

        {/* Attribution line */}
        <div
          style={{
            opacity: interpolate(frame, [60, 70], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            marginTop: 60,
          }}
        >
          <div
            style={{
              ...monoStyle,
              fontSize: 22,
              color: COLORS.accentGreen,
            }}
          >
            &mdash; CLINT / CRTZ FOUNDER
          </div>
        </div>
      </div>
    </div>
  );
};
