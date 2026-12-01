import React from 'react';
import { useCurrentFrame, interpolate, spring } from 'remotion';
import { VIDEO_FPS, COLORS } from '../constants';
import { fullScreen, safeZone, headingStyle, monoStyle } from '../styles';
import { TechGrid } from '../components/TechGrid';
import { MilitaryTag } from '../components/MilitaryTag';

export const Scene2Brand: React.FC = () => {
  const frame = useCurrentFrame();

  const slideIn = (delay: number) =>
    interpolate(frame - delay, [0, 8], [80, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

  const fadeIn = (delay: number) =>
    interpolate(frame - delay, [0, 6], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

  const barWidth = spring({
    frame: frame - 5,
    fps: VIDEO_FPS,
    config: { damping: 28, stiffness: 350, mass: 0.5 },
  });

  return (
    <div style={fullScreen}>
      <TechGrid />
      <div style={{ ...safeZone, justifyContent: 'center', gap: 40 }}>
        <MilitaryTag text="// SECTION 01" delay={0} />

        <div
          style={{
            opacity: fadeIn(5),
            transform: `translateX(${slideIn(5)}px)`,
          }}
        >
          <div style={{ ...headingStyle, fontSize: 72 }}>
            BORN IN THE
          </div>
          <div
            style={{
              ...headingStyle,
              fontSize: 96,
              color: COLORS.accentYellow,
            }}
          >
            STREETS
          </div>
        </div>

        {/* Yellow bar */}
        <div
          style={{
            width: `${barWidth * 60}%`,
            height: 6,
            backgroundColor: COLORS.accentYellow,
          }}
        />

        <div
          style={{
            opacity: fadeIn(18),
            transform: `translateX(${slideIn(18)}px)`,
          }}
        >
          <div
            style={{
              ...monoStyle,
              fontSize: 28,
              color: COLORS.textPrimary,
              opacity: 0.7,
              maxWidth: 700,
              lineHeight: 1.5,
            }}
          >
            LONDON&apos;S UNDERGROUND FASHION MOVEMENT.
            <br />
            NO ADS. NO RULES. PURE DEMAND.
          </div>
        </div>

        {/* Stats row */}
        <div
          style={{
            display: 'flex',
            gap: 40,
            marginTop: 40,
            opacity: fadeIn(28),
          }}
        >
          {[
            { value: '2017', label: 'EST.' },
            { value: 'UK', label: 'ORIGIN' },
            { value: '???', label: 'NEXT DROP' },
          ].map((stat) => (
            <div key={stat.label} style={{ textAlign: 'center' }}>
              <div
                style={{
                  ...headingStyle,
                  fontSize: 48,
                  color: COLORS.accentYellow,
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  ...monoStyle,
                  fontSize: 18,
                  color: COLORS.accentGreen,
                  marginTop: 8,
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
