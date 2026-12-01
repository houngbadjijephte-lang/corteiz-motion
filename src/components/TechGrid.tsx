import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { VIDEO_WIDTH, VIDEO_HEIGHT, COLORS } from '../constants';

export const TechGrid: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const spacing = 60;
  const cols = Math.ceil(VIDEO_WIDTH / spacing);
  const rows = Math.ceil(VIDEO_HEIGHT / spacing);

  return (
    <svg
      width={VIDEO_WIDTH}
      height={VIDEO_HEIGHT}
      style={{ position: 'absolute', top: 0, left: 0, opacity }}
    >
      {Array.from({ length: cols + 1 }, (_, i) => (
        <line
          key={`v${i}`}
          x1={i * spacing}
          y1={0}
          x2={i * spacing}
          y2={VIDEO_HEIGHT}
          stroke={COLORS.gridLine}
          strokeWidth={1}
        />
      ))}
      {Array.from({ length: rows + 1 }, (_, i) => (
        <line
          key={`h${i}`}
          x1={0}
          y1={i * spacing}
          x2={VIDEO_WIDTH}
          y2={i * spacing}
          stroke={COLORS.gridLine}
          strokeWidth={1}
        />
      ))}
    </svg>
  );
};
