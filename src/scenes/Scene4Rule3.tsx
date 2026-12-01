import React from 'react';
import { useCurrentFrame, interpolate, spring } from 'remotion';
import { VIDEO, SAFE, C, FONT } from '../theme';

const SPLIT_Y = 750;
const SPLIT_H = 520;
const HALF_W = (VIDEO.width - SAFE.left - SAFE.right) / 2;

const BrandTag: React.FC<{
  name: string;
  y: number;
  frame: number;
  delay: number;
}> = ({ name, y, frame, delay }) => {
  const opacity = interpolate(frame - delay, [0, 5], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const slideX = interpolate(frame - delay, [0, 6], [-40, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const strikeW = interpolate(frame - delay, [8, 16], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        opacity,
        transform: `translateX(${slideX}px)`,
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        gap: 14,
      }}
    >
      <div
        style={{
          fontFamily: FONT.heading,
          fontWeight: 900,
          fontSize: 38,
          color: 'rgba(245,245,245,0.5)',
          letterSpacing: '-0.01em',
          position: 'relative',
        }}
      >
        {name}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: -4,
            width: `${strikeW}%`,
            height: 3,
            backgroundColor: '#EF4444',
            transform: 'translateY(-50%) rotate(-2deg)',
          }}
        />
      </div>
    </div>
  );
};

const ExchangeArrows: React.FC<{ frame: number }> = ({ frame }) => {
  const arrowDelay = 30;
  const opacity = interpolate(frame - arrowDelay, [0, 6], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const bounce = interpolate(frame - arrowDelay, [0, 15, 30, 45, 60], [0, 8, 0, 8, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const pulseOpacity = interpolate((frame - arrowDelay) % 20, [0, 10, 20], [0.6, 1, 0.6]);

  return (
    <svg
      width={80}
      height={SPLIT_H}
      viewBox={`0 0 80 ${SPLIT_H}`}
      style={{ opacity, position: 'absolute', left: '50%', top: 0, transform: 'translateX(-50%)' }}
    >
      <line x1={40} y1={30} x2={40} y2={SPLIT_H - 30}
        stroke="rgba(245,245,245,0.1)" strokeWidth={2} strokeDasharray="6,8" />

      <g transform={`translate(0, ${-bounce})`} opacity={pulseOpacity}>
        <polygon points="20,180 60,180 40,140" fill={C.yellow} />
        <rect x={35} y={180} width={10} height={40} fill={C.yellow} rx={2} />
      </g>

      <g transform={`translate(0, ${bounce})`} opacity={pulseOpacity}>
        <polygon points="20,300 60,300 40,340" fill={C.yellow} />
        <rect x={35} y={260} width={10} height={40} fill={C.yellow} rx={2} />
      </g>
    </svg>
  );
};

const CrtzBadge: React.FC<{ frame: number }> = ({ frame }) => {
  const badgeDelay = 25;
  const scale = spring({
    frame: frame - badgeDelay,
    fps: VIDEO.fps,
    config: { damping: 18, stiffness: 380, mass: 0.4 },
  });
  const opacity = interpolate(frame - badgeDelay, [0, 3], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const glow = interpolate(frame - badgeDelay, [0, 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        opacity,
        transform: `scale(${scale})`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 16,
      }}
    >
      <div
        style={{
          fontFamily: FONT.heading,
          fontWeight: 900,
          fontSize: 56,
          color: C.yellow,
          letterSpacing: '0.08em',
          textShadow: `0 0 ${glow * 30}px rgba(234,179,8,0.4)`,
        }}
      >
        CRTZ
      </div>
      <svg width={60} height={60} viewBox="0 0 60 60">
        <circle cx={30} cy={30} r={26} fill="none" stroke={C.yellow} strokeWidth={3} />
        <polyline points="18,30 27,40 44,22" fill="none"
          stroke={C.yellow} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div
        style={{
          fontFamily: FONT.mono,
          fontSize: 16,
          color: C.green,
          letterSpacing: '0.1em',
        }}
      >
        BOLO PUFFER
      </div>
    </div>
  );
};

const ViewsCounter: React.FC<{ frame: number }> = ({ frame }) => {
  const counterDelay = 55;
  const opacity = interpolate(frame - counterDelay, [0, 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const progress = interpolate(frame - counterDelay, [0, 90], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const count = Math.floor(
    interpolate(progress, [0, 0.2, 0.5, 0.8, 1], [0, 2_000_000, 12_000_000, 38_000_000, 50_000_000])
  );

  const formatted = count >= 1_000_000
    ? `${(count / 1_000_000).toFixed(1).replace('.', ',')}M`
    : count.toLocaleString('fr-FR');

  const barWidth = interpolate(progress, [0, 1], [0, 100]);
  const isHot = count > 30_000_000;
  const pulse = isHot ? interpolate(frame % 10, [0, 5, 10], [0.7, 1, 0.7]) : 1;

  const shareScale = spring({
    frame: frame - counterDelay - 60,
    fps: VIDEO.fps,
    config: { damping: 20, stiffness: 350, mass: 0.5 },
  });
  const shareOpacity = interpolate(frame - counterDelay - 60, [0, 4], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{ opacity, width: VIDEO.width - SAFE.left - SAFE.right }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          marginBottom: 10,
        }}
      >
        <span
          style={{
            fontFamily: FONT.mono,
            fontSize: 18,
            color: C.green,
            letterSpacing: '0.1em',
          }}
        >
          VUES ORGANIQUES
        </span>
        <span
          style={{
            fontFamily: FONT.mono,
            fontSize: 16,
            color: 'rgba(245,245,245,0.35)',
          }}
        >
          0 € DÉPENSÉ
        </span>
      </div>

      <div
        style={{
          fontFamily: FONT.heading,
          fontWeight: 900,
          fontSize: 88,
          color: C.yellow,
          letterSpacing: '-0.03em',
          lineHeight: 1,
          opacity: pulse,
          textShadow: isHot ? '0 0 30px rgba(234,179,8,0.35)' : 'none',
        }}
      >
        {formatted}+
      </div>

      <div
        style={{
          marginTop: 14,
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
            boxShadow: barWidth > 70 ? `0 0 12px ${C.yellow}` : 'none',
          }}
        />
      </div>

      {/* Share / engagement badges */}
      <div
        style={{
          display: 'flex',
          gap: 20,
          marginTop: 20,
          opacity: shareOpacity,
          transform: `scale(${shareScale})`,
        }}
      >
        {['TIKTOK', 'TWITTER', 'INSTA'].map((platform) => (
          <div
            key={platform}
            style={{
              fontFamily: FONT.mono,
              fontSize: 14,
              color: 'rgba(245,245,245,0.5)',
              border: '1px solid rgba(245,245,245,0.12)',
              padding: '5px 14px',
              borderRadius: 4,
              letterSpacing: '0.06em',
            }}
          >
            {platform}
          </div>
        ))}
      </div>
    </div>
  );
};

export const Scene4Rule3: React.FC = () => {
  const frame = useCurrentFrame();

  const tagScale = spring({
    frame,
    fps: VIDEO.fps,
    config: { damping: 28, stiffness: 350, mass: 0.5 },
  });
  const tagOpacity = interpolate(frame, [0, 4], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const titleOpacity = interpolate(frame, [3, 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const titleY = interpolate(frame, [3, 10], [20, 0], {
    extrapolateLeft: 'clamp',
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
          background: 'radial-gradient(ellipse 55% 50% at 50% 42%, transparent 0%, rgba(0,0,0,0.7) 65%, rgba(0,0,0,0.95) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Safe zone content */}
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
          gap: 20,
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
            }}
          >
            RÈGLE 03/03
          </div>
        </div>

        {/* Title */}
        <div
          style={{
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            fontFamily: FONT.heading,
            fontWeight: 900,
            fontSize: 50,
            color: C.text,
            textAlign: 'center',
            lineHeight: 1.1,
          }}
        >
          BOLO{' '}
          <span style={{ color: C.yellow }}>EXCHANGE</span>
        </div>

        {/* Split screen exchange */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: SPLIT_H,
            display: 'flex',
            marginTop: 10,
          }}
        >
          {/* Left: luxury brands */}
          <div
            style={{
              width: HALF_W - 40,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'flex-start',
              gap: 28,
              paddingLeft: 10,
            }}
          >
            <BrandTag name="NIKE" y={0} frame={frame} delay={12} />
            <BrandTag name="TNF" y={1} frame={frame} delay={18} />
            <BrandTag name="MONCLER" y={2} frame={frame} delay={24} />
            <BrandTag name="CANADA G." y={3} frame={frame} delay={30} />
          </div>

          {/* Center arrows */}
          <ExchangeArrows frame={frame} />

          {/* Right: CRTZ badge */}
          <div
            style={{
              width: HALF_W - 40,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <CrtzBadge frame={frame} />
          </div>
        </div>

        {/* Views counter */}
        <ViewsCounter frame={frame} />
      </div>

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
