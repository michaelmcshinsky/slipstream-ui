/**
 * Theme Types
 * 
 * Type definitions for the theming system
 */

export type ThemeColors = {
  background: string;
  foreground: string;
  primary: string;
  'primary-foreground': string;
  /**
   * Readable primary for text roles (links, active nav, eyebrows) on light
   * surfaces and primary/10 tints. `primary` itself stays a fill colour:
   * a brand hue bright enough for a button background is too light for
   * normal-size text on white.
   */
  'primary-ink': string;
  /**
   * Primary fill on hover: a touch darker on light surfaces, a touch lighter
   * on dark ones. Optional for hand-built themes; Tailwind falls back to
   * `--primary` when it is absent.
   */
  'primary-hover'?: string;
  secondary: string;
  'secondary-foreground': string;
  muted: string;
  'muted-foreground': string;
  accent: string;
  'accent-foreground': string;
  destructive: string;
  'destructive-foreground': string;
  success: string;
  'success-foreground': string;
  'success-ink': string;
  warning: string;
  'warning-foreground': string;
  /** Status label/text colour that clears AA on a neutral surface. */
  'warning-ink': string;
  info: string;
  'info-foreground': string;
  'info-ink': string;
  border: string;
  input: string;
  ring: string;
  card: string;
  'card-foreground': string;
  popover: string;
  'popover-foreground': string;

  /**
   * Inverse section surface: a dark band in light mode and a light band in
   * dark mode. Section scopes these tokens onto its children so cards,
   * borders and muted text stay readable inside a contrasting band.
   */
  inverse: string;
  'inverse-foreground': string;
  'inverse-muted': string;
  'inverse-muted-foreground': string;
  'inverse-border': string;
  'inverse-card': string;
  'inverse-card-foreground': string;
  'inverse-primary': string;
  'inverse-primary-foreground': string;
};

export type Theme = {
  name: string;
  colors: ThemeColors;
  /**
   * UA color scheme for this theme. Emitted as `color-scheme` so native
   * chrome (scrollbars, form controls, date pickers) follows the theme
   * instead of the operating system preference.
   */
  colorScheme?: 'light' | 'dark';
  borderRadius?: string;
  radius?: {
    lg: string;
    md: string;
    sm: string;
  };
  /** Spacing density: controls padding/height of interactive elements. */
  density?: {
    /** Vertical padding token (default '0.5rem'). */
    space: string;
    /** Control height token (default '2.25rem'). */
    controlHeight: string;
  };
  /** Motion tokens for transitions and animations. */
  motion?: ThemeMotion;
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> feat/ops-console-demo
  /**
   * Font stacks for the type finish. Emitted as `--font-sans-stack` and
   * `--font-mono-stack`; Tailwind maps them to `font-sans` / `font-mono`, so a
   * theme can switch the type character without forking component markup.
   */
  typography?: ThemeTypography;
};

/** Font stacks that carry a theme's type character. */
export type ThemeTypography = {
  /** Body/UI stack (`--font-sans-stack`). */
  sans?: string;
  /** Code, data and monospace stack (`--font-mono-stack`). */
  mono?: string;
<<<<<<< HEAD
=======
>>>>>>> feat/motion-tokens
=======
>>>>>>> feat/ops-console-demo
};

/**
 * Motion tokens. Components and telemetry surfaces should read these instead
 * of raw millisecond values so a theme can slow everything down or speed it
 * up in one place.
 */
export type ThemeMotion = {
  /** Fast transition duration (default '150ms'). */
  fast: string;
  /** Normal transition duration (default '250ms'). */
  normal: string;
  /** Slow transition duration (default '400ms'). */
  slow: string;
  /**
   * Shared cadence for repeating telemetry such as status plates, meters and
   * live tables (default '500ms'). Coordinated panels read the same beat so
   * they stay in phase instead of drifting apart.
   */
  beat?: string;
  /** Standard easing curve (default 'cubic-bezier(0.4, 0, 0.2, 1)'). */
  ease: string;
  /** Entrance/exit easing curve (default 'cubic-bezier(0.0, 0, 0.2, 1)'). */
  easeIn: string;
  /** Spring-like easing for emphasis (default 'cubic-bezier(0.34, 1.56, 0.64, 1)'). */
  easeOut: string;
};

export type ThemeConfig = {
  /**
   * Brand color in HSL format (e.g., "224 89% 58%")
   */
  brandColor?: string;
  /**
   * Border radius in rem
   */
  borderRadius?: string;
  /**
   * Whether to use dark mode as default
   */
  darkMode?: boolean;
  /**
   * Spacing density: 'compact' | 'normal' | 'relaxed'
   */
  density?: 'compact' | 'normal' | 'relaxed';
  /**
   * Override individual motion tokens. Omitted tokens keep the house
   * defaults, so `{ motion: { slow: '600ms' } }` changes one duration.
   */
  motion?: Partial<ThemeMotion>;
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> feat/ops-console-demo
  /**
   * Replace the body or monospace stack. Components pick it up through the
   * Tailwind `font-sans` / `font-mono` utilities.
   */
  typography?: ThemeTypography;
<<<<<<< HEAD
=======
>>>>>>> feat/motion-tokens
=======
>>>>>>> feat/ops-console-demo
};
