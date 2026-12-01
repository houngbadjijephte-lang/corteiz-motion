import React from 'react';
import { useCurrentFrame, interpolate, spring } from 'remotion';
import { VIDEO, SAFE, C, FONT } from '../theme';

const RADAR_CX = VIDEO.width / 2;
const RADAR_CY = 820;
const RADAR_R = 320;

const RadarSweep: React.FC<{ frame: number }> = ({ frame }) => {
  const angle = (frame * 4) % 360;
  const rad = (angle * Math.PI) / 180;
  const endX = RADAR_CX + Math.cos(rad) * RADAR_R;
  const endY = RADAR_CY + Math.sin(rad) * RADAR_R;

  const radarOpacity = interpolate(frame, [5, 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <svg
      width={VIDEO.width}
      height={VIDEO.height}
      style={{ position: 'absolute', top: 0, left: 0, opacity: radarOpacity }}
    >
      <defs>
        <radialGradient id="radarGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={C.green} stopOpacity={0.12} />
          <stop offset="100%" stopColor={C.green} stopOpacity={0} />
        </radialGradient>
        <linearGradient id="sweepGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={C.green} stopOpacity={0} />
          <stop offset="100%" stopColor={C.green} stopOpacity={0.25} />
        </linearGradient>
      </defs>

      {/* Radar background */}
      <circle cx={RADAR_CX} cy={RADAR_CY} r={RADAR_R}
        fill="url(#radarGrad)" stroke={C.green} strokeWidth={1.5} opacity={0.4} />

      {/* Concentric rings */}
      {[0.33, 0.66].map((ratio) => (
        <circle key={ratio} cx={RADAR_CX} cy={RADAR_CY} r={RADAR_R * ratio}
          fill="none" stroke={C.green} strokeWidth={1} opacity={0.2} />
      ))}

      {/* Cross lines */}
      <line x1={RADAR_CX - RADAR_R} y1={RADAR_CY} x2={RADAR_CX + RADAR_R} y2={RADAR_CY}
        stroke={C.green} strokeWidth={1} opacity={0.15} />
      <line x1={RADAR_CX} y1={RADAR_CY - RADAR_R} x2={RADAR_CX} y2={RADAR_CY + RADAR_R}
        stroke={C.green} strokeWidth={1} opacity={0.15} />

      {/* Sweep line */}
      <line x1={RADAR_CX} y1={RADAR_CY} x2={endX} y2={endY}
        stroke={C.green} strokeWidth={2} opacity={0.6} />

      {/* Sweep trail */}
      <path
        d={`M${RADAR_CX},${RADAR_CY} L${endX},${endY} A${RADAR_R},${RADAR_R} 0 0,0 ${RADAR_CX + Math.cos(rad - 0.5) * RADAR_R},${RADAR_CY + Math.sin(rad - 0.5) * RADAR_R} Z`}
        fill={C.green} opacity={0.06}
      />
    </svg>
  );
};

interface PinData {
  label: string;
  coords: string;
  x: number;
  y: number;
  delay: number;
}

const PINS: PinData[] = [
  { label: 'LONDON', coords: '51.5074° N, 0.1278° W', x: RADAR_CX - 140, y: RADAR_CY - 100, delay: 25 },
  { label: 'PARIS', coords: '48.8566° N, 2.3522° E', x: RADAR_CX + 100, y: RADAR_CY + 60, delay: 40 },
];

const GpsPin: React.FC<{ pin: PinData; frame: number }> = ({ pin, frame }) => {
  const pinScale = spring({
    frame: frame - pin.delay,
    fps: VIDEO.fps,
    config: { damping: 18, stiffness: 400, mass: 0.4 },
  });
  const pinOpacity = interpolate(frame - pin.delay, [0, 3], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const pingRadius = interpolate(frame - pin.delay, [5, 25], [8, 50], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const pingOpacity = interpolate(frame - pin.delay, [5, 25], [0.5, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <g opacity={pinOpacity}>
      {/* Ping ripple */}
      <circle cx={pin.x} cy={pin.y} r={pingRadius}
        fill="none" stroke={C.yellow} strokeWidth={2} opacity={pingOpacity} />

      {/* Pin dot */}
      <circle cx={pin.x} cy={pin.y} r={8 * pinScale}
        fill={C.yellow} />
      <circle cx={pin.x} cy={pin.y} r={3 * pinScale}
        fill={C.bg} />

      {/* Label */}
      <g transform={`translate(${pin.x + 20}, ${pin.y - 20})`}>
        <rect x={0} y={-18} width={pin.label.length * 14 + 20} height={24}
          fill="rgba(11,11,12,0.85)" rx={3} />
        <text x={10} y={0} fontFamily={FONT.mono} fontSize={16}
          fontWeight={700} fill={C.yellow} letterSpacing={3}>
          {pin.label}
        </text>
        <text x={0} y={22} fontFamily={FONT.mono} fontSize={13}
          fill={C.green} opacity={0.8} letterSpacing={1}>
          {pin.coords}
        </text>
      </g>
    </g>
  );
};

const RunnerIcon: React.FC<{ x: number; y: number; opacity: number; scale: number }> = ({ x, y, opacity, scale }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
    <circle cx={0} cy={-10} r={4} fill={C.text} />
    <line x1={0} y1={-6} x2={0} y2={4} stroke={C.text} strokeWidth={2} strokeLinecap="round" />
    <line x1={-5} y1={-2} x2={5} y2={-2} stroke={C.text} strokeWidth={1.5} strokeLinecap="round" />
    <line x1={0} y1={4} x2={-4} y2={12} stroke={C.text} strokeWidth={1.5} strokeLinecap="round" />
    <line x1={0} y1={4} x2={4} y2={12} stroke={C.text} strokeWidth={1.5} strokeLinecap="round" />
  </g>
);

const RUNNER_SEEDS = [
  { angle: 30, dist: 1.1 }, { angle: 75, dist: 0.95 },
  { angle: 120, dist: 1.05 }, { angle: 165, dist: 0.9 },
  { angle: 210, dist: 1.15 }, { angle: 255, dist: 0.85 },
  { angle: 300, dist: 1.0 }, { angle: 345, dist: 0.92 },
];

const ConvergingRunners: React.FC<{ frame: number }> = ({ frame }) => {
  const convergeStart = 80;
  const progress = interpolate(frame - convergeStart, [0, 100], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const runnersOpacity = interpolate(frame - convergeStart, [0, 10], [0, 0.7], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <svg
      width={VIDEO.width}
      height={VIDEO.height}
      style={{ position: 'absolute', top: 0, left: 0 }}
    >
      {RUNNER_SEEDS.map((seed, i) => {
        const rad = (seed.angle * Math.PI) / 180;
        const startDist = RADAR_R * seed.dist;
        const currentDist = interpolate(progress, [0, 1], [startDist, 20]);
        const x = RADAR_CX + Math.cos(rad) * currentDist;
        const y = RADAR_CY + Math.sin(rad) * currentDist;
        const scale = interpolate(progress, [0, 1], [0.6, 1]);

        return (
          <RunnerIcon key={i} x={x} y={y} opacity={runnersOpacity} scale={scale} />
        );
      })}
    </svg>
  );
};

const Countdown: React.FC<{ frame: number }> = ({ frame }) => {
  const cdDelay = 60;
  const cdOpacity = interpolate(frame - cdDelay, [0, 6], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const totalSeconds = interpolate(frame - cdDelay, [0, 100], [59, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const mins = Math.max(0, Math.floor(totalSeconds / 60));
  const secs = Math.max(0, Math.floor(totalSeconds % 60));
  const display = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  const isUrgent = totalSeconds < 15;
  const urgentPulse = isUrgent
    ? interpolate(frame % 8, [0, 4, 8], [0.7, 1, 0.7])
    : 1;

  return (
    <div
      style={{
        opacity: cdOpacity * urgentPulse,
        textAlign: 'center',
      }}
    >
      <div
        style={{
          fontFamily: FONT.mono,
          fontSize: 18,
          color: C.green,
          letterSpacing: '0.12em',
          marginBottom: 8,
        }}
      >
        DROP DANS
      </div>
      <div
        style={{
          fontFamily: FONT.heading,
          fontWeight: 900,
          fontSize: isUrgent ? 110 : 96,
          color: isUrgent ? C.yellow : C.text,
          letterSpacing: '-0.03em',
          lineHeight: 1,
          textShadow: isUrgent ? '0 0 25px rgba(234,179,8,0.4)' : 'none',
          transition: 'font-size 0.1s',
        }}
      >
        {display}
      </div>
    </div>
  );
};

export const Scene3Rule2: React.FC = () => {
  const frame = useCurrentFrame();

  const tagScale = spring({
    frame,
    fps: VIDEO.fps,
    config: { damping: 28, stiffness: 350, mass: 0.5 },
  });
  const tagOpacity = interpolate(frame, [0, 4], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const exitFlash = interpolate(frame, [204, 207, 210], [0, 0.8, 1], {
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
      <RadarSweep frame={frame} />
      <ConvergingRunners frame={frame} />

      {/* Vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse 55% 50% at 50% 43%, transparent 0%, rgba(0,0,0,0.7) 65%, rgba(0,0,0,0.95) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* GPS Pins on radar */}
      <svg
        width={VIDEO.width}
        height={VIDEO.height}
        style={{ position: 'absolute', top: 0, left: 0 }}
      >
        {PINS.map((pin) => (
          <GpsPin key={pin.label} pin={pin} frame={frame} />
        ))}
      </svg>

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
          gap: 24,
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
            RÈGLE 02/03
          </div>
        </div>

        {/* Title */}
        <div
          style={{
            fontFamily: FONT.heading,
            fontWeight: 900,
            fontSize: 52,
            color: C.text,
            textAlign: 'center',
            lineHeight: 1.1,
            opacity: interpolate(frame, [4, 12], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            transform: `translateY(${interpolate(frame, [4, 12], [20, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })}px)`,
          }}
        >
          DROPS{' '}
          <span style={{ color: C.yellow }}>SECRETS</span>
        </div>

        {/* Countdown */}
        <Countdown frame={frame} />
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
