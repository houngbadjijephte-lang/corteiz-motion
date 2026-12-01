import React from 'react';
import { useCurrentFrame, interpolate, spring } from 'remotion';
import { VIDEO, SAFE, C, FONT } from '../theme';

const ScratchGrid: React.FC = () => (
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
);

const BrowserWindow: React.FC<{ frame: number }> = ({ frame }) => {
  const windowScale = spring({
    frame,
    fps: VIDEO.fps,
    config: { damping: 28, stiffness: 300, mass: 0.6 },
  });
  const windowOpacity = interpolate(frame, [0, 5], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const cursorBlink = interpolate(frame % 20, [0, 10, 10.1, 20], [1, 1, 0, 0]);

  const lockScale = spring({
    frame: frame - 15,
    fps: VIDEO.fps,
    config: { damping: 20, stiffness: 400, mass: 0.4 },
  });

  return (
    <div
      style={{
        opacity: windowOpacity,
        transform: `scale(${windowScale})`,
        width: VIDEO.width - SAFE.left - SAFE.right,
        border: `2px solid rgba(245,245,245,0.15)`,
        borderRadius: 12,
        overflow: 'hidden',
        backgroundColor: 'rgba(24,24,27,0.9)',
      }}
    >
      {/* Browser chrome */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          padding: '14px 20px',
          backgroundColor: 'rgba(11,11,12,0.95)',
          borderBottom: '1px solid rgba(245,245,245,0.08)',
          gap: 10,
        }}
      >
        <div style={{ display: 'flex', gap: 8 }}>
          {['#FF5F57', '#FFBD2E', '#28CA41'].map((color) => (
            <div
              key={color}
              style={{
                width: 14,
                height: 14,
                borderRadius: '50%',
                backgroundColor: color,
                opacity: 0.8,
              }}
            />
          ))}
        </div>
        <div
          style={{
            flex: 1,
            backgroundColor: 'rgba(245,245,245,0.06)',
            borderRadius: 6,
            padding: '8px 16px',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <svg width={14} height={14} viewBox="0 0 14 14">
            <path d="M7,1 L7,3 M7,11 L7,13 M1,7 L3,7 M11,7 L13,7"
              stroke={C.green} strokeWidth={2} strokeLinecap="round" />
            <rect x={4} y={4} width={6} height={6} rx={1}
              fill="none" stroke={C.green} strokeWidth={1.5} />
          </svg>
          <span
            style={{
              fontFamily: FONT.mono,
              fontSize: 16,
              color: C.text,
              opacity: 0.7,
              letterSpacing: '0.02em',
            }}
          >
            crtz.xyz
          </span>
        </div>
      </div>

      {/* Page content */}
      <div
        style={{
          padding: '50px 40px 60px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 30,
        }}
      >
        {/* Lock icon */}
        <svg
          width={80} height={90} viewBox="0 0 80 90"
          style={{ transform: `scale(${lockScale})` }}
        >
          <path d="M22,38 Q22,10 40,10 Q58,10 58,38" fill="none"
            stroke={C.yellow} strokeWidth={4} strokeLinecap="round" />
          <rect x={14} y={36} width={52} height={38} rx={6}
            fill={C.yellow} />
          <circle cx={40} cy={51} r={5.5} fill={C.bg} />
          <rect x={37.5} y={51} width={5} height={11} rx={2} fill={C.bg} />
        </svg>

        <div
          style={{
            fontFamily: FONT.heading,
            fontWeight: 900,
            fontSize: 36,
            color: C.text,
            textAlign: 'center',
            letterSpacing: '-0.01em',
          }}
        >
          ACCÈS RESTREINT
        </div>

        {/* Password field */}
        <div
          style={{
            width: '85%',
            border: `2px solid rgba(245,245,245,0.2)`,
            borderRadius: 8,
            padding: '18px 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: 'rgba(11,11,12,0.6)',
          }}
        >
          <span
            style={{
              fontFamily: FONT.mono,
              fontSize: 32,
              color: C.text,
              letterSpacing: '0.3em',
            }}
          >
            ••••••••
          </span>
          <div
            style={{
              width: 2,
              height: 28,
              backgroundColor: C.yellow,
              opacity: cursorBlink,
            }}
          />
        </div>

        <div
          style={{
            fontFamily: FONT.mono,
            fontSize: 16,
            color: C.green,
            letterSpacing: '0.08em',
            opacity: 0.7,
          }}
        >
          MOT DE PASSE REQUIS
        </div>
      </div>
    </div>
  );
};

const QueueCounter: React.FC<{ frame: number }> = ({ frame }) => {
  const counterDelay = 50;
  const opacity = interpolate(frame - counterDelay, [0, 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const counterProgress = interpolate(frame - counterDelay, [0, 80], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const count = Math.floor(
    interpolate(counterProgress, [0, 0.3, 0.6, 0.85, 1], [0, 8000, 32000, 68000, 85247])
  );

  const formatted = count.toLocaleString('fr-FR');

  const barWidth = interpolate(counterProgress, [0, 1], [0, 100], {
    extrapolateRight: 'clamp',
  });

  const pulseOpacity = count > 70000
    ? interpolate(frame % 10, [0, 5, 10], [0.6, 1, 0.6])
    : 1;

  return (
    <div style={{ opacity, width: VIDEO.width - SAFE.left - SAFE.right }}>
      {/* Label */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          marginBottom: 12,
        }}
      >
        <span
          style={{
            fontFamily: FONT.mono,
            fontSize: 20,
            color: C.green,
            letterSpacing: '0.1em',
          }}
        >
          FILE D&apos;ATTENTE
        </span>
        <span
          style={{
            fontFamily: FONT.mono,
            fontSize: 18,
            color: 'rgba(245,245,245,0.4)',
          }}
        >
          EN DIRECT
        </span>
      </div>

      {/* Counter */}
      <div
        style={{
          fontFamily: FONT.heading,
          fontWeight: 900,
          fontSize: 96,
          color: C.yellow,
          letterSpacing: '-0.03em',
          lineHeight: 1,
          opacity: pulseOpacity,
          textShadow: count > 50000 ? '0 0 30px rgba(234,179,8,0.3)' : 'none',
        }}
      >
        {formatted}+
      </div>

      {/* Progress bar */}
      <div
        style={{
          marginTop: 16,
          width: '100%',
          height: 6,
          backgroundColor: 'rgba(245,245,245,0.08)',
          borderRadius: 3,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${barWidth}%`,
            height: '100%',
            backgroundColor: C.yellow,
            borderRadius: 3,
            boxShadow: barWidth > 80 ? `0 0 12px ${C.yellow}` : 'none',
          }}
        />
      </div>

      <div
        style={{
          fontFamily: FONT.mono,
          fontSize: 15,
          color: 'rgba(245,245,245,0.3)',
          marginTop: 10,
          letterSpacing: '0.05em',
        }}
      >
        PERSONNES EN ATTENTE
      </div>
    </div>
  );
};

const SoldOutFlash: React.FC<{ frame: number }> = ({ frame }) => {
  const flashDelay = 145;

  const bgFlash = interpolate(frame - flashDelay, [0, 2, 5], [0, 0.9, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const stampScale = spring({
    frame: frame - flashDelay - 3,
    fps: VIDEO.fps,
    config: { damping: 18, stiffness: 450, mass: 0.35 },
  });

  const stampOpacity = interpolate(frame - flashDelay - 3, [0, 2], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const stampRotation = interpolate(frame - flashDelay - 3, [0, 4], [-8, -4], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <>
      {/* White flash */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: '#FFFFFF',
          opacity: bgFlash,
          pointerEvents: 'none',
        }}
      />

      {/* SOLD OUT stamp */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: `translate(-50%, -50%) rotate(${stampRotation}deg) scale(${stampScale})`,
          opacity: stampOpacity,
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            border: `5px solid ${C.yellow}`,
            borderRadius: 8,
            padding: '18px 44px',
            backgroundColor: 'rgba(234,179,8,0.08)',
            boxShadow: '0 0 40px rgba(234,179,8,0.25)',
          }}
        >
          <div
            style={{
              fontFamily: FONT.heading,
              fontWeight: 900,
              fontSize: 56,
              color: C.yellow,
              textAlign: 'center',
              letterSpacing: '-0.02em',
              lineHeight: 1.2,
            }}
          >
            SOLD OUT
          </div>
          <div
            style={{
              fontFamily: FONT.mono,
              fontWeight: 700,
              fontSize: 28,
              color: C.yellow,
              textAlign: 'center',
              letterSpacing: '0.08em',
              marginTop: 4,
            }}
          >
            EN 2 MIN
          </div>
        </div>
      </div>
    </>
  );
};

export const Scene2Rule1: React.FC = () => {
  const frame = useCurrentFrame();

  const tagScale = spring({
    frame,
    fps: VIDEO.fps,
    config: { damping: 28, stiffness: 350, mass: 0.5 },
  });
  const tagOpacity = interpolate(frame, [0, 4], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const exitFlash = interpolate(frame, [174, 177, 180], [0, 0.8, 1], {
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
      <ScratchGrid />

      {/* Vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse 55% 50% at 50% 40%, transparent 0%, rgba(0,0,0,0.75) 70%, rgba(0,0,0,0.95) 100%)',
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
          gap: 32,
        }}
      >
        {/* Section tag */}
        <div
          style={{
            opacity: tagOpacity,
            transform: `scale(${tagScale})`,
            transformOrigin: 'left center',
            alignSelf: 'flex-start',
          }}
        >
          <div
            style={{
              fontFamily: FONT.mono,
              fontWeight: 700,
              fontSize: 20,
              color: C.green,
              border: `2px solid ${C.green}`,
              padding: '6px 16px',
              letterSpacing: '0.08em',
              display: 'inline-block',
            }}
          >
            RÈGLE 01/03
          </div>
        </div>

        {/* Browser window */}
        <BrowserWindow frame={frame} />

        {/* Queue counter */}
        <QueueCounter frame={frame} />
      </div>

      {/* Sold out flash */}
      <SoldOutFlash frame={frame} />

      {/* Exit flash */}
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
