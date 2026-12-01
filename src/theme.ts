export const VIDEO = {
  width: 1080,
  height: 1920,
  fps: 30,
  totalFrames: 840,
} as const;

export const SAFE = {
  top: 120,
  bottom: 120,
  left: 80,
  right: 80,
} as const;

export const C = {
  bg: '#0B0B0C',
  bgAlt: '#18181B',
  text: '#F5F5F5',
  yellow: '#EAB308',
  green: '#4D7C0F',
  grid: 'rgba(245, 245, 245, 0.04)',
} as const;

export const FONT = {
  heading: 'Arial Black, Impact, sans-serif',
  mono: '"Courier New", monospace',
} as const;

export const SCENES = {
  s1: { start: 0, duration: 120 },
  s2: { start: 120, duration: 180 },
  s3: { start: 300, duration: 210 },
  s4: { start: 510, duration: 180 },
  s5: { start: 690, duration: 150 },
} as const;
