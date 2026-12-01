import React from 'react';
import { useCurrentFrame, interpolate, spring } from 'remotion';
import { VIDEO_FPS, VIDEO_WIDTH, COLORS } from '../constants';
import { fullScreen, safeZone, headingStyle, monoStyle } from '../styles';
import { TechGrid } from '../components/TechGrid';
import { MilitaryTag } from '../components/MilitaryTag';

const StatBlock: React.FC<{
  value: string;
  label: string;
  delay: number;
}> = ({ value, label, delay }) => {
  const frame = useCurrentFrame();
  const progress = spring({
    frame: frame - delay,
    fps: VIDEO_FPS,
    config: { damping: 25, stiffness: 300, mass: 0.5 },
  });
  const opacity = interpolate(frame - delay, [0, 5], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        opacity,
        transform: `scale(${progress})`,
        textAlign: 'center',
        border: `1px solid rgba(245,245,245,0.1)`,
        padding: '30px 20px',
        flex: 1,
        backgroundColor: 'rgba(24, 24, 27, 0.8)',
      }}
    >
      <div
        style={{
          ...headingStyle,
          fontSize: 64,
          color: COLORS.accentYellow,
        }}
      >
        {value}
      </div>
      <div
        style={{
          ...monoStyle,
          fontSize: 18,
          color: COLORS.accentGreen,
          marginTop: 12,
        }}
      >
        {label}
      </div>
    </div>
  );
};

export const Scene5Community: React.FC = () => {
  const frame = useCurrentFrame();

  const titleY = interpolate(frame, [0, 12], [-60, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const titleOpacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const barWidth = interpolate(frame, [15, 30], [0, VIDEO_WIDTH - 160], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={fullScreen}>
      <TechGrid />
      <div style={{ ...safeZone, justifyContent: 'center', gap: 36 }}>
        <MilitaryTag text="// COMMUNITY" delay={0} />

        <div
          style={{
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
          }}
        >
          <div style={{ ...headingStyle, fontSize: 72 }}>
            THE <span style={{ color: COLORS.accentYellow }}>MOVEMENT</span>
          </div>
        </div>

        {/* Progress bar */}
        <div
          style={{
            width: '100%',
            height: 8,
            backgroundColor: 'rgba(245,245,245,0.1)',
            position: 'relative',
          }}
        >
          <div
            style={{
              width: barWidth,
              height: '100%',
              backgroundColor: COLORS.accentYellow,
            }}
          />
        </div>

        {/* Stats grid */}
        <div style={{ display: 'flex', gap: 16 }}>
          <StatBlock value="1M+" label="FOLLOWERS" delay={15} />
          <StatBlock value="30+" label="COUNTRIES" delay={20} />
        </div>

        <div style={{ display: 'flex', gap: 16 }}>
          <StatBlock value="100K" label="SOLD / DROP" delay={25} />
          <StatBlock value="0" label="ADS SPENT" delay={30} />
        </div>
      </div>
    </div>
  );
};
