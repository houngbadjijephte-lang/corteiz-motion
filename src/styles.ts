import { CSSProperties } from 'react';
import {
  VIDEO_WIDTH,
  VIDEO_HEIGHT,
  SAFE_MARGIN_TOP,
  SAFE_MARGIN_BOTTOM,
  SAFE_MARGIN_LEFT,
  SAFE_MARGIN_RIGHT,
  COLORS,
} from './constants';

export const fullScreen: CSSProperties = {
  width: VIDEO_WIDTH,
  height: VIDEO_HEIGHT,
  backgroundColor: COLORS.bgPrimary,
  overflow: 'hidden',
  position: 'relative',
};

export const safeZone: CSSProperties = {
  position: 'absolute',
  top: SAFE_MARGIN_TOP,
  bottom: SAFE_MARGIN_BOTTOM,
  left: SAFE_MARGIN_LEFT,
  right: SAFE_MARGIN_RIGHT,
  display: 'flex',
  flexDirection: 'column',
};

export const headingStyle: CSSProperties = {
  fontFamily: 'Arial Black, Impact, sans-serif',
  fontWeight: 900,
  color: COLORS.textPrimary,
  textTransform: 'uppercase',
  letterSpacing: '-0.02em',
  lineHeight: 1.05,
  margin: 0,
};

export const monoStyle: CSSProperties = {
  fontFamily: '"Courier New", monospace',
  fontWeight: 700,
  letterSpacing: '0.05em',
  textTransform: 'uppercase',
};

export const tagStyle: CSSProperties = {
  ...monoStyle,
  fontSize: 24,
  color: COLORS.accentGreen,
  border: `2px solid ${COLORS.accentGreen}`,
  padding: '6px 16px',
  display: 'inline-block',
};

export const yellowAccentStyle: CSSProperties = {
  color: COLORS.accentYellow,
};
