import React from 'react';
import { useCurrentFrame, interpolate, spring } from 'remotion';
import { VIDEO_FPS, VIDEO_WIDTH, COLORS } from '../constants';
import { fullScreen, safeZone, headingStyle, monoStyle } from '../styles';
import { TechGrid } from '../components/TechGrid';
import { MilitaryTag } from '../components/MilitaryTag';

const ProductCard: React.FC<{
  name: string;
  code: string;
  delay: number;
}> = ({ name, code, delay }) => {
  const frame = useCurrentFrame();
  const scale = spring({
    frame: frame - delay,
    fps: VIDEO_FPS,
    config: { damping: 25, stiffness: 300, mass: 0.6 },
  });
  const opacity = interpolate(frame - delay, [0, 5], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        opacity,
        transform: `scale(${scale})`,
        border: `2px solid ${COLORS.accentYellow}`,
        padding: '30px 40px',
        width: VIDEO_WIDTH - 160 - 80,
        backgroundColor: 'rgba(234, 179, 8, 0.05)',
      }}
    >
      <div style={{ ...monoStyle, fontSize: 18, color: COLORS.accentGreen }}>
        {code}
      </div>
      <div
        style={{
          ...headingStyle,
          fontSize: 56,
          marginTop: 12,
        }}
      >
        {name}
      </div>
    </div>
  );
};

export const Scene3Product: React.FC = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 8], [0, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <div style={fullScreen}>
      <TechGrid />
      <div
        style={{
          ...safeZone,
          justifyContent: 'center',
          gap: 24,
        }}
      >
        <div style={{ opacity: titleOpacity }}>
          <MilitaryTag text="// DROP CATALOG" />
        </div>

        <div
          style={{
            ...headingStyle,
            fontSize: 64,
            opacity: titleOpacity,
            marginBottom: 20,
          }}
        >
          ICONIC <span style={{ color: COLORS.accentYellow }}>PIECES</span>
        </div>

        <ProductCard name="ALCATRAZ HOODIE" code="CRTZ-ALC-001" delay={10} />
        <ProductCard name="CARGO GUERILLAZ" code="CRTZ-CGO-002" delay={18} />
        <ProductCard name="BOLO TRACK SET" code="CRTZ-BTS-003" delay={26} />
      </div>
    </div>
  );
};
