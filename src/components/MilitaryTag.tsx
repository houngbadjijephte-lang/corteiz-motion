import React, { CSSProperties } from 'react';
import { useCurrentFrame, interpolate, spring } from 'remotion';
import { VIDEO_FPS, COLORS } from '../constants';
import { monoStyle } from '../styles';

interface MilitaryTagProps {
  text: string;
  color?: string;
  delay?: number;
  style?: CSSProperties;
}

export const MilitaryTag: React.FC<MilitaryTagProps> = ({
  text,
  color = COLORS.accentGreen,
  delay = 0,
  style,
}) => {
  const frame = useCurrentFrame();
  const scale = spring({
    frame: frame - delay,
    fps: VIDEO_FPS,
    config: { damping: 30, stiffness: 300, mass: 0.6 },
  });
  const opacity = interpolate(frame - delay, [0, 3], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        ...monoStyle,
        fontSize: 22,
        color,
        border: `2px solid ${color}`,
        padding: '6px 18px',
        display: 'inline-block',
        opacity,
        transform: `scale(${scale})`,
        transformOrigin: 'left center',
        ...style,
      }}
    >
      {text}
    </div>
  );
};
