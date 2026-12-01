import React from 'react';
import { useCurrentFrame, interpolate, spring } from 'remotion';
import { VIDEO, SAFE, C, FONT } from '../theme';

const WORDS = ['COMMENT', 'CORTEIZ', 'A', 'CASSÉ', 'LES', 'CODES', 'DU', 'LUXE'];
const WORD_INTERVAL = 5;

const TechGrid: React.FC = () => (
  <svg
    width={VIDEO.width}
    height={VIDEO.height}
    style={{ position: 'absolute', top: 0, left: 0 }}
  >
    {Array.from({ length: Math.ceil(VIDEO.width / 60) + 1 }, (_, i) => (
      <line
        key={`v${i}`}
        x1={i * 60} y1={0} x2={i * 60} y2={VIDEO.height}
        stroke={C.grid} strokeWidth={1}
      />
    ))}
    {Array.from({ length: Math.ceil(VIDEO.height / 60) + 1 }, (_, i) => (
      <line
        key={`h${i}`}
        x1={0} y1={i * 60} x2={VIDEO.width} y2={i * 60}
        stroke={C.grid} strokeWidth={1}
      />
    ))}
  </svg>
);

const CageSilhouette: React.FC<{ opacity: number }> = ({ opacity }) => (
  <svg
    width={360}
    height={420}
    viewBox="0 0 360 420"
    style={{ opacity, position: 'absolute', bottom: SAFE.bottom + 40, alignSelf: 'center' }}
  >
    {/* Cage body */}
    <rect x={40} y={60} width={280} height={300} rx={8}
      fill="none" stroke={C.yellow} strokeWidth={3} opacity={0.7} />
    {/* Vertical bars */}
    {[100, 140, 180, 220, 260].map((x) => (
      <line key={x} x1={x} y1={60} x2={x} y2={360}
        stroke={C.yellow} strokeWidth={2.5} opacity={0.5} />
    ))}
    {/* Horizontal bars */}
    {[140, 220, 300].map((y) => (
      <line key={y} x1={40} y1={y} x2={320} y2={y}
        stroke={C.yellow} strokeWidth={2} opacity={0.4} />
    ))}
    {/* Top arch (Alcatraz style) */}
    <path d="M40,60 Q180,-20 320,60" fill="none"
      stroke={C.yellow} strokeWidth={3} opacity={0.7} />
    {/* ALCATRAZ label */}
    <text x={180} y={30} textAnchor="middle"
      fontFamily={FONT.mono} fontSize={18} fontWeight={700}
      fill={C.green} letterSpacing={6} opacity={0.8}>
      ALCATRAZ
    </text>
  </svg>
);

const Padlock: React.FC<{ progress: number }> = ({ progress }) => (
  <svg
    width={80}
    height={90}
    viewBox="0 0 80 90"
    style={{
      position: 'absolute',
      bottom: SAFE.bottom + 340,
      alignSelf: 'center',
      transform: `scale(${progress})`,
    }}
  >
    {/* Shackle */}
    <path d="M20,40 Q20,8 40,8 Q60,8 60,40" fill="none"
      stroke={C.yellow} strokeWidth={5} strokeLinecap="round" />
    {/* Body */}
    <rect x={10} y={38} width={60} height={45} rx={6}
      fill={C.yellow} />
    {/* Keyhole */}
    <circle cx={40} cy={55} r={7} fill={C.bg} />
    <rect x={37} y={55} width={6} height={14} rx={2} fill={C.bg} />
  </svg>
);

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();

  const flashOpacity = interpolate(frame, [0, 2, 5], [0.8, 0.8, 0], {
    extrapolateRight: 'clamp',
  });

  const cageDelay = WORDS.length * WORD_INTERVAL + 10;
  const cageOpacity = interpolate(frame - cageDelay, [0, 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const padlockDelay = cageDelay + 15;
  const padlockProgress = spring({
    frame: frame - padlockDelay,
    fps: VIDEO.fps,
    config: { damping: 25, stiffness: 400, mass: 0.5 },
  });

  const badgeDelay = padlockDelay + 10;
  const badgeScale = spring({
    frame: frame - badgeDelay,
    fps: VIDEO.fps,
    config: { damping: 22, stiffness: 350, mass: 0.5 },
  });
  const badgeOpacity = interpolate(frame - badgeDelay, [0, 3], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        width: VIDEO.width,
        height: VIDEO.height,
        backgroundColor: C.bg,
        overflow: 'hidden',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      <TechGrid />

      {/* Flash blanc d'ouverture */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: '#FFFFFF',
          opacity: flashOpacity,
          pointerEvents: 'none',
        }}
      />

      {/* Zone de sécurité */}
      <div
        style={{
          position: 'absolute',
          top: SAFE.top,
          bottom: SAFE.bottom,
          left: SAFE.left,
          right: SAFE.right,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {/* Titre mot par mot */}
        <div
          style={{
            marginTop: 80,
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '8px 16px',
            maxWidth: 800,
          }}
        >
          {WORDS.map((word, i) => {
            const wordDelay = i * WORD_INTERVAL + 3;
            const wordOpacity = interpolate(frame - wordDelay, [0, 3], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            const wordY = interpolate(frame - wordDelay, [0, 4], [30, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            const isAccent = word === 'CORTEIZ' || word === 'LUXE';

            return (
              <div
                key={i}
                style={{
                  fontFamily: FONT.heading,
                  fontWeight: 900,
                  fontSize: isAccent ? 82 : 68,
                  color: isAccent ? C.yellow : C.text,
                  textTransform: 'uppercase',
                  letterSpacing: '-0.02em',
                  lineHeight: 1.1,
                  opacity: wordOpacity,
                  transform: `translateY(${wordY}px)`,
                }}
              >
                {word}
              </div>
            );
          })}
        </div>

        {/* Badge "0 € DE PUB" */}
        <div
          style={{
            marginTop: 50,
            opacity: badgeOpacity,
            transform: `scale(${badgeScale}) rotate(-3deg)`,
            transformOrigin: 'center center',
            border: `3px solid ${C.yellow}`,
            padding: '12px 32px',
            backgroundColor: 'rgba(234, 179, 8, 0.08)',
          }}
        >
          <span
            style={{
              fontFamily: FONT.mono,
              fontWeight: 700,
              fontSize: 36,
              color: C.yellow,
              letterSpacing: '0.08em',
            }}
          >
            0 € DE PUB
          </span>
        </div>
      </div>

      {/* Cage Alcatraz */}
      <CageSilhouette opacity={cageOpacity} />

      {/* Cadenas */}
      <Padlock progress={padlockProgress} />
    </div>
  );
};
