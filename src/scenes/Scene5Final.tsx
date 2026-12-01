import React from 'react';
import { useCurrentFrame, interpolate, spring } from 'remotion';
import { VIDEO, SAFE, C, FONT } from '../theme';

interface CardData {
  label: string;
  sub: string;
  icon: React.ReactNode;
  delay: number;
}

const DiamondIcon: React.FC = () => (
  <svg width={48} height={48} viewBox="0 0 48 48">
    <polygon points="24,4 44,20 24,44 4,20" fill="none"
      stroke={C.yellow} strokeWidth={2.5} strokeLinejoin="round" />
    <line x1={4} y1={20} x2={44} y2={20} stroke={C.yellow} strokeWidth={1.5} />
    <polyline points="14,20 24,4 34,20" fill="none"
      stroke={C.yellow} strokeWidth={1.5} strokeLinejoin="round" />
    <line x1={24} y1={20} x2={24} y2={44} stroke={C.yellow} strokeWidth={1} opacity={0.5} />
  </svg>
);

const FistIcon: React.FC = () => (
  <svg width={48} height={48} viewBox="0 0 48 48">
    <path d="M16,34 L16,22 Q16,18 20,18 L22,18 Q24,18 24,20 L24,16 Q24,12 28,12 L28,16 Q28,12 32,12 L32,20 Q34,16 36,16 Q40,16 40,20 L40,32 Q40,40 32,42 L22,42 Q16,42 16,34 Z"
      fill="none" stroke={C.yellow} strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" />
  </svg>
);

const FlameIcon: React.FC = () => (
  <svg width={48} height={48} viewBox="0 0 48 48">
    <path d="M24,4 Q32,16 32,24 Q32,34 24,38 Q16,34 16,24 Q16,16 24,4 Z"
      fill="none" stroke={C.yellow} strokeWidth={2.5} strokeLinejoin="round" />
    <path d="M24,20 Q28,26 28,30 Q28,34 24,36 Q20,34 20,30 Q20,26 24,20 Z"
      fill={C.yellow} opacity={0.3} />
  </svg>
);

const CARDS: CardData[] = [
  { label: 'RARETÉ', sub: 'ACCÈS LIMITÉ', icon: <DiamondIcon />, delay: 0 },
  { label: 'COMMUNAUTÉ', sub: 'ARMÉE LOYALE', icon: <FistIcon />, delay: 18 },
  { label: 'HYPE ORGANIQUE', sub: '0 € DE PUB', icon: <FlameIcon />, delay: 36 },
];

const RapidCard: React.FC<{ card: CardData; frame: number }> = ({ card, frame }) => {
  const localFrame = frame - card.delay;

  const scale = spring({
    frame: localFrame,
    fps: VIDEO.fps,
    config: { damping: 16, stiffness: 420, mass: 0.35 },
  });
  const opacity = interpolate(localFrame, [0, 3], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const slideY = interpolate(localFrame, [0, 5], [30, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        opacity,
        transform: `scale(${scale}) translateY(${slideY}px)`,
        width: VIDEO.width - SAFE.left - SAFE.right,
        border: `2px solid rgba(234,179,8,0.25)`,
        borderRadius: 10,
        padding: '24px 30px',
        backgroundColor: 'rgba(234,179,8,0.04)',
        display: 'flex',
        alignItems: 'center',
        gap: 24,
      }}
    >
      {card.icon}
      <div>
        <div
          style={{
            fontFamily: FONT.heading,
            fontWeight: 900,
            fontSize: 34,
            color: C.yellow,
            letterSpacing: '-0.01em',
            lineHeight: 1.2,
          }}
        >
          {card.label}
        </div>
        <div
          style={{
            fontFamily: FONT.mono,
            fontSize: 16,
            color: C.green,
            letterSpacing: '0.08em',
            marginTop: 4,
          }}
        >
          {card.sub}
        </div>
      </div>
    </div>
  );
};

const RulesTheWorld: React.FC<{ frame: number }> = ({ frame }) => {
  const revealDelay = 70;
  const localFrame = frame - revealDelay;

  const zoomScale = interpolate(localFrame, [0, 12], [3, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const opacity = interpolate(localFrame, [0, 4], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const glowIntensity = interpolate(localFrame, [12, 40], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const stampDelay = revealDelay + 18;
  const stampScale = spring({
    frame: frame - stampDelay,
    fps: VIDEO.fps,
    config: { damping: 14, stiffness: 500, mass: 0.3 },
  });
  const stampOpacity = interpolate(frame - stampDelay, [0, 2], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const stampRotation = interpolate(frame - stampDelay, [0, 5], [-12, -5], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const subtitleOpacity = interpolate(frame - stampDelay - 10, [0, 6], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 30,
      }}
    >
      <div
        style={{
          opacity,
          transform: `scale(${zoomScale})`,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontFamily: FONT.heading,
            fontWeight: 900,
            fontSize: 72,
            color: C.text,
            letterSpacing: '-0.02em',
            lineHeight: 1.1,
          }}
        >
          CORTEIZ
        </div>
        <div
          style={{
            fontFamily: FONT.heading,
            fontWeight: 900,
            fontSize: 54,
            color: C.yellow,
            letterSpacing: '0.04em',
            lineHeight: 1.1,
            textShadow: `0 0 ${glowIntensity * 40}px rgba(234,179,8,0.4)`,
          }}
        >
          RULES THE WORLD
        </div>
      </div>

      {/* Stamp */}
      <div
        style={{
          opacity: stampOpacity,
          transform: `rotate(${stampRotation}deg) scale(${stampScale})`,
          border: `4px solid ${C.yellow}`,
          borderRadius: 6,
          padding: '10px 32px',
          backgroundColor: 'rgba(234,179,8,0.06)',
          boxShadow: '0 0 30px rgba(234,179,8,0.2)',
        }}
      >
        <div
          style={{
            fontFamily: FONT.mono,
            fontWeight: 700,
            fontSize: 26,
            color: C.yellow,
            letterSpacing: '0.12em',
          }}
        >
          DEPUIS LA RUE
        </div>
      </div>

      {/* Subtitle */}
      <div
        style={{
          opacity: subtitleOpacity,
          fontFamily: FONT.mono,
          fontSize: 18,
          color: 'rgba(245,245,245,0.5)',
          letterSpacing: '0.06em',
          textAlign: 'center',
        }}
      >
        SANS PUB. SANS COMPROMIS.
      </div>
    </div>
  );
};

export const Scene5Final: React.FC = () => {
  const frame = useCurrentFrame();

  const showCards = frame < 75;

  const bgFlash = interpolate(frame, [68, 70, 73], [0, 0.9, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const fadeOut = interpolate(frame, [140, 150], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        width: VIDEO.width,
        height: VIDEO.height,
        backgroundColor: '#050506',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Subtle grid */}
      <svg
        width={VIDEO.width}
        height={VIDEO.height}
        style={{ position: 'absolute', top: 0, left: 0 }}
      >
        {Array.from({ length: Math.ceil(VIDEO.width / 80) + 1 }, (_, i) => (
          <line
            key={`v${i}`}
            x1={i * 80 + (i % 3) * 2} y1={0}
            x2={i * 80 - (i % 2) * 2} y2={VIDEO.height}
            stroke="rgba(245,245,245,0.03)" strokeWidth={1}
          />
        ))}
        {Array.from({ length: Math.ceil(VIDEO.height / 80) + 1 }, (_, i) => (
          <line
            key={`h${i}`}
            x1={0} y1={i * 80 + (i % 2) * 3}
            x2={VIDEO.width} y2={i * 80 - (i % 3) * 2}
            stroke="rgba(245,245,245,0.03)" strokeWidth={1}
          />
        ))}
      </svg>

      {/* Vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse 55% 50% at 50% 45%, transparent 0%, rgba(0,0,0,0.75) 65%, rgba(0,0,0,0.95) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Phase 1: Rapid cards */}
      {showCards && (
        <div
          style={{
            position: 'absolute',
            top: SAFE.top,
            bottom: SAFE.bottom,
            left: SAFE.left,
            right: SAFE.right,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 22,
          }}
        >
          {CARDS.map((card) => (
            <RapidCard key={card.label} card={card} frame={frame} />
          ))}
        </div>
      )}

      {/* White flash transition */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: '#FFFFFF',
          opacity: bgFlash,
          pointerEvents: 'none',
        }}
      />

      {/* Phase 2: RULES THE WORLD */}
      {!showCards && (
        <RulesTheWorld frame={frame} />
      )}

      {/* Final fade out */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: '#000000',
          opacity: 1 - fadeOut,
          pointerEvents: 'none',
        }}
      />
    </div>
  );
};
