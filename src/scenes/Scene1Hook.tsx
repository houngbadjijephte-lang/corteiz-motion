import React from 'react';
import { useCurrentFrame, interpolate, spring } from 'remotion';
import { VIDEO, SAFE, C, FONT } from '../theme';

const WORDS = ['COMMENT', 'CORTEIZ', 'A', 'CASSÉ', 'LES', 'CODES', 'DU', 'LUXE'];
const WORD_INTERVAL = 4;

const Vignette: React.FC<{ intensity: number }> = ({ intensity }) => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      background: `radial-gradient(ellipse 50% 45% at 50% 35%, transparent 0%, rgba(0,0,0,${0.7 * intensity}) 70%, rgba(0,0,0,${0.95 * intensity}) 100%)`,
      pointerEvents: 'none',
    }}
  />
);

const Spotlight: React.FC<{ opacity: number }> = ({ opacity }) => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      background: `radial-gradient(ellipse 35% 25% at 50% 30%, rgba(245,245,245,0.06) 0%, transparent 100%)`,
      opacity,
      pointerEvents: 'none',
    }}
  />
);

const ChalkMarks: React.FC<{ frame: number }> = ({ frame }) => {
  const groups = [
    { x: 100, y: 720, delay: 8 },
    { x: 260, y: 700, delay: 14 },
    { x: 420, y: 730, delay: 20 },
    { x: 700, y: 710, delay: 26 },
    { x: 860, y: 740, delay: 32 },
  ];

  return (
    <svg
      width={VIDEO.width}
      height={VIDEO.height}
      style={{ position: 'absolute', top: 0, left: 0 }}
    >
      {groups.map((g, gi) => {
        const groupOpacity = interpolate(frame - g.delay, [0, 4], [0, 0.25], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        return (
          <g key={gi} opacity={groupOpacity}>
            {[0, 1, 2, 3].map((i) => (
              <line
                key={i}
                x1={g.x + i * 22}
                y1={g.y}
                x2={g.x + i * 22 + 3}
                y2={g.y + 55}
                stroke="rgba(200,200,190,0.6)"
                strokeWidth={4}
                strokeLinecap="round"
              />
            ))}
            <line
              x1={g.x - 6}
              y1={g.y + 38}
              x2={g.x + 3 * 22 + 10}
              y2={g.y + 14}
              stroke="rgba(200,200,190,0.5)"
              strokeWidth={3.5}
              strokeLinecap="round"
            />
          </g>
        );
      })}
    </svg>
  );
};

const ScratchGrid: React.FC<{ opacity: number }> = ({ opacity }) => (
  <svg
    width={VIDEO.width}
    height={VIDEO.height}
    style={{ position: 'absolute', top: 0, left: 0, opacity }}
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
);

const CageSilhouette: React.FC<{ opacity: number; frame: number }> = ({ opacity, frame }) => {
  const glowPulse = interpolate(frame % 40, [0, 20, 40], [0.5, 0.8, 0.5]);

  return (
    <svg
      width={400}
      height={460}
      viewBox="0 0 400 460"
      style={{ opacity, position: 'absolute', bottom: SAFE.bottom + 20, alignSelf: 'center' }}
    >
      <defs>
        <filter id="cageGlow">
          <feGaussianBlur stdDeviation={3} result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g filter="url(#cageGlow)" opacity={glowPulse}>
        <rect x={40} y={70} width={320} height={330} rx={6}
          fill="none" stroke={C.yellow} strokeWidth={2.5} opacity={0.6} />
        {[110, 155, 200, 245, 290].map((x) => (
          <line key={x} x1={x} y1={70} x2={x} y2={400}
            stroke={C.yellow} strokeWidth={2} opacity={0.4} />
        ))}
        {[160, 240, 320].map((y) => (
          <line key={y} x1={40} y1={y} x2={360} y2={y}
            stroke={C.yellow} strokeWidth={1.5} opacity={0.3} />
        ))}
        <path d="M40,70 Q200,-30 360,70" fill="none"
          stroke={C.yellow} strokeWidth={2.5} opacity={0.6} />
        <text x={200} y={40} textAnchor="middle"
          fontFamily={FONT.mono} fontSize={16} fontWeight={700}
          fill={C.green} letterSpacing={8} opacity={0.6}>
          ALCATRAZ
        </text>
      </g>
    </svg>
  );
};

const Padlock: React.FC<{ progress: number }> = ({ progress }) => (
  <svg
    width={70}
    height={80}
    viewBox="0 0 70 80"
    style={{
      position: 'absolute',
      bottom: SAFE.bottom + 370,
      alignSelf: 'center',
      transform: `scale(${progress})`,
      filter: 'drop-shadow(0 0 8px rgba(234,179,8,0.4))',
    }}
  >
    <path d="M18,36 Q18,6 35,6 Q52,6 52,36" fill="none"
      stroke={C.yellow} strokeWidth={4.5} strokeLinecap="round" />
    <rect x={8} y={34} width={54} height={40} rx={5}
      fill={C.yellow} />
    <circle cx={35} cy={50} r={6} fill={C.bg} />
    <rect x={32.5} y={50} width={5} height={12} rx={2} fill={C.bg} />
  </svg>
);

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();

  const vignetteIn = interpolate(frame, [0, 20], [0.3, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const spotlightIn = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const gridIn = interpolate(frame, [0, 25], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const cageDelay = WORDS.length * WORD_INTERVAL + 8;
  const cageOpacity = interpolate(frame - cageDelay, [0, 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const padlockDelay = cageDelay + 12;
  const padlockProgress = spring({
    frame: frame - padlockDelay,
    fps: VIDEO.fps,
    config: { damping: 22, stiffness: 450, mass: 0.4 },
  });

  const badgeDelay = padlockDelay + 8;
  const badgeScale = spring({
    frame: frame - badgeDelay,
    fps: VIDEO.fps,
    config: { damping: 20, stiffness: 400, mass: 0.4 },
  });
  const badgeOpacity = interpolate(frame - badgeDelay, [0, 2], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const exitFlash = interpolate(frame, [115, 118, 120], [0, 0.9, 1], {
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
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      <ScratchGrid opacity={gridIn} />
      <ChalkMarks frame={frame} />
      <Spotlight opacity={spotlightIn} />
      <Vignette intensity={vignetteIn} />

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
            marginTop: 60,
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '6px 14px',
            maxWidth: 820,
          }}
        >
          {WORDS.map((word, i) => {
            const wordDelay = i * WORD_INTERVAL + 2;
            const wordOpacity = interpolate(frame - wordDelay, [0, 2], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            const wordY = interpolate(frame - wordDelay, [0, 3], [25, 0], {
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
                  fontSize: isAccent ? 82 : 66,
                  color: isAccent ? C.yellow : C.text,
                  textTransform: 'uppercase',
                  letterSpacing: '-0.02em',
                  lineHeight: 1.1,
                  opacity: wordOpacity,
                  transform: `translateY(${wordY}px)`,
                  textShadow: isAccent
                    ? '0 0 30px rgba(234,179,8,0.3)'
                    : '0 2px 8px rgba(0,0,0,0.6)',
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
            marginTop: 40,
            opacity: badgeOpacity,
            transform: `scale(${badgeScale}) rotate(-4deg)`,
            transformOrigin: 'center center',
            border: `3px solid ${C.yellow}`,
            padding: '10px 28px',
            backgroundColor: 'rgba(234, 179, 8, 0.06)',
            boxShadow: '0 0 20px rgba(234,179,8,0.15)',
          }}
        >
          <span
            style={{
              fontFamily: FONT.mono,
              fontWeight: 700,
              fontSize: 34,
              color: C.yellow,
              letterSpacing: '0.1em',
            }}
          >
            0 € DE PUB
          </span>
        </div>
      </div>

      {/* Cage Alcatraz */}
      <CageSilhouette opacity={cageOpacity} frame={frame} />

      {/* Cadenas */}
      <Padlock progress={padlockProgress} />

      {/* Flash de sortie (cut franc vers Scene 2) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: '#FFFFFF',
          opacity: exitFlash,
          pointerEvents: 'none',
        }}
      />
    </div>
  );
};
