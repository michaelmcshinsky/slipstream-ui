import type { Theme } from '../types';
import { createTheme } from '../create-theme';

/**
 * Industrial monospace stack. Exported so consumers and demos can name the
 * same stack when they want the console finish without the full preset.
 */
export const CONSOLE_FONT_STACK =
  'ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace';

/**
 * Console motion: quicker feedback than the house set, a decisive ease with no
 * overshoot, and the same 500ms telemetry beat so status panels still share a
 * cadence with the default theme.
 */
const CONSOLE_MOTION = {
  fast: '100ms',
  normal: '180ms',
  slow: '300ms',
  beat: '500ms',
  ease: 'cubic-bezier(0.2, 0, 0, 1)',
  easeIn: 'cubic-bezier(0, 0, 0.2, 1)',
  easeOut: 'cubic-bezier(0.22, 1, 0.36, 1)',
};

const typography = { sans: CONSOLE_FONT_STACK, mono: CONSOLE_FONT_STACK };

const lightBase = createTheme({
  brandColor: '20 90% 40%',
  borderRadius: '0.25rem',
  density: 'compact',
  motion: CONSOLE_MOTION,
  typography,
});

/**
 * Console theme - warm technical paper, amber signal color, sharp corners,
 * compact controls and a monospace finish. Same component structure as every
 * other preset; only tokens change.
 */
export const consoleTheme: Theme = {
  ...lightBase,
  name: 'console',
  colors: {
    ...lightBase.colors,
    background: '40 20% 97%',
    foreground: '210 30% 8%',
    card: '0 0% 100%',
    'card-foreground': '210 30% 8%',
    popover: '0 0% 100%',
    'popover-foreground': '210 30% 8%',
    secondary: '40 14% 93%',
    'secondary-foreground': '210 30% 10%',
    muted: '40 14% 93%',
    'muted-foreground': '215 12% 38%',
    accent: '40 14% 90%',
    'accent-foreground': '210 30% 10%',
    primary: '20 90% 40%',
    'primary-foreground': '0 0% 100%',
    'primary-ink': '20 90% 32%',
    destructive: '0 70% 40%',
    'destructive-foreground': '0 0% 100%',
    success: '145 70% 28%',
    'success-foreground': '0 0% 100%',
    'success-ink': '145 75% 22%',
    warning: '42 95% 34%',
    'warning-foreground': '40 95% 10%',
    'warning-ink': '40 95% 28%',
    info: '195 85% 32%',
    'info-foreground': '0 0% 100%',
    'info-ink': '195 90% 26%',
    border: '210 12% 68%',
    input: '210 12% 52%',
    ring: '20 90% 40%',
    inverse: '210 25% 10%',
    'inverse-foreground': '40 12% 94%',
    'inverse-muted': '210 12% 20%',
    'inverse-muted-foreground': '210 8% 72%',
    'inverse-border': '210 10% 30%',
    'inverse-card': '210 18% 14%',
    'inverse-card-foreground': '40 12% 94%',
    'inverse-primary': '20 95% 62%',
    'inverse-primary-foreground': '20 40% 8%',
  },
};

const darkBase = createTheme({
  brandColor: '24 95% 56%',
  borderRadius: '0.25rem',
  darkMode: true,
  density: 'compact',
  motion: CONSOLE_MOTION,
  typography,
});

/**
 * Console dark theme - the control-room skin: graphite surfaces, crisp
 * borders, amber signal color, phosphor status hues and the monospace finish.
 */
export const consoleDarkTheme: Theme = {
  ...darkBase,
  name: 'console-dark',
  colorScheme: 'dark',
  colors: {
    ...darkBase.colors,
    background: '210 10% 6%',
    foreground: '40 12% 92%',
    card: '210 9% 9%',
    'card-foreground': '40 12% 92%',
    popover: '210 9% 12%',
    'popover-foreground': '40 12% 92%',
    secondary: '210 8% 15%',
    'secondary-foreground': '40 12% 92%',
    muted: '210 8% 15%',
    'muted-foreground': '210 8% 68%',
    accent: '210 8% 18%',
    'accent-foreground': '40 12% 94%',
    primary: '24 95% 70%',
    'primary-foreground': '24 30% 8%',
    'primary-ink': '24 95% 70%',
    destructive: '0 80% 68%',
    'destructive-foreground': '0 40% 8%',
    success: '142 62% 52%',
    'success-foreground': '150 40% 8%',
    'success-ink': '142 60% 72%',
    warning: '45 95% 62%',
    'warning-foreground': '45 90% 10%',
    'warning-ink': '45 95% 74%',
    info: '190 80% 58%',
    'info-foreground': '200 50% 8%',
    'info-ink': '190 80% 72%',
    border: '210 8% 38%',
    input: '210 8% 44%',
    ring: '24 95% 70%',
    inverse: '40 12% 92%',
    'inverse-foreground': '210 20% 8%',
    'inverse-muted': '40 8% 82%',
    'inverse-muted-foreground': '210 8% 32%',
    'inverse-border': '40 8% 72%',
    'inverse-card': '0 0% 100%',
    'inverse-card-foreground': '210 20% 8%',
    'inverse-primary': '20 90% 38%',
    'inverse-primary-foreground': '0 0% 100%',
  },
};
