export type AppThemeMode = 'light' | 'dark';

type ThemeColors = {
  bg: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  textMuted: string;
  border: string;
  accent: string;
  accent2: string;
  danger: string;
  success: string;
  warning: string;
};

export type AppTheme = {
  mode: AppThemeMode;
  colors: ThemeColors;
  radius: {
    sm: number;
    md: number;
    lg: number;
    xl: number;
  };
  space: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
  };
  textSize: {
    sm: number;
    md: number;
    lg: number;
    xl: number;
  };
};

/**
 * MindMarshal brand: clean, sharp, motivational, attention‑friendly.
 * High contrast, clear surfaces, purposeful accent.
 */
export const appTheme: AppTheme = {
  mode: 'dark',
  colors: {
    bg: '#0B1220',
    surface: '#0F1B2E',
    surfaceAlt: '#12233D',
    text: '#EAF0FF',
    textMuted: '#AAB7D6',
    border: 'rgba(234,240,255,0.10)',
    accent: '#4F8CFF',
    accent2: '#7C5CFF',
    danger: '#FF4D6D',
    success: '#2CE6A5',
    warning: '#FFB020',
  },
  radius: {
    sm: 10,
    md: 14,
    lg: 18,
    xl: 26,
  },
  space: {
    xs: 6,
    sm: 10,
    md: 14,
    lg: 18,
    xl: 24,
  },
  textSize: {
    sm: 13,
    md: 15,
    lg: 18,
    xl: 24,
  },
};

