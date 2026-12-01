import React from 'react';
import { useCurrentFrame, interpolate, spring } from 'remotion';
import { VIDEO_FPS, VIDEO_WIDTH, VIDEO_HEIGHT, COLORS } from '../constants';
import { fullScreen, safeZone, headingStyle, monoStyle } from '../styles';
import { TechGrid } from '../components/TechGrid';

export const Scene4Hype: React.FC = () => {
  const frame = useCurrentFrame();

  const stampRotation = interpolate(frame, [5, 10], [-15, -8], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const stampScale = spring({
    frame: frame - 5,
    fps: VIDEO_FPS,
    config: { damping: 20, stiffness: 400, mass: 0.4 },
  });

  const stampOpacity = interpolate(frame, [5, 8], [0, 0.9], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const textSlide = (delay: number) =>
    interpolate(frame - delay, [0, 10], [VIDEO_WIDTH, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

  const textOpacity = (delay: number) =>
    interpolate(frame - delay, [0, 6], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

  const scanLineY = interpolate(
    frame,
    [0, 120],
    [0, VIDEO_HEIGHT],
    { extrapolateRight: 'clamp' }
  );

  return (
    <div style={fullScreen}>
      <TechGrid />

      {/* Scan line effect */}
      <div
        style={{
          position: 'absolute',
          top: scanLineY,
          left: 0,
          width: VIDEO_WIDTH,
          height: 2,
          backgroundColor: COLORS.accentGreen,
          opacity: 0.3,
          boxShadow: `0 0 20px ${COLORS.accentGreen}`,
        }}
      />

      <div
        style={{
          ...safeZone,
          justifyContent: 'center',
          gap: 50,
        }}
      >
        {/* Big hype text */}
        <div
          style={{
            opacity: textOpacity(0),
            transform: `translateX(${textSlide(0)}px)`,
          }}
        >
          <div style={{ ...headingStyle, fontSize: 100 }}>SOLD</div>
        </div>
        <div
          style={{
            opacity: textOpacity(5),
            transform: `translateX(${textSlide(5)}px)`,
          }}
        >
          <div style={{ ...headingStyle, fontSize: 100 }}>OUT IN</div>
        </div>
        <div
          style={{
            opacity: textOpacity(10),
            transform: `translateX(${textSlide(10)}px)`,
          }}
        >
          <div
            style={{
              ...headingStyle,
              fontSize: 160,
              color: COLORS.accentYellow,
            }}
          >
            &lt;60s
          </div>
        </div>

        {/* Demand stamp */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: `translate(-50%, -50%) rotate(${stampRotation}deg) scale(${stampScale})`,
            opacity: stampOpacity,
            border: `6px solid ${COLORS.accentYellow}`,
            borderRadius: 12,
            padding: '20px 40px',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              ...monoStyle,
              fontSize: 42,
              color: COLORS.accentYellow,
              textAlign: 'center',
            }}
          >
            HIGH DEMAND
          </div>
        </div>
      </div>
    </div>
  );
};
