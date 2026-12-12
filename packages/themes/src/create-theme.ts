import type { Theme, ThemeConfig, ThemeColors, ThemeMotion } from './types';

/**
 * House motion defaults: two short durations for interaction feedback, a slow
 * duration for overlays, and one 500ms cadence for repeating telemetry.
 * `easeOut` is deliberately spring-like; use it only for emphasis, never for
 * something that moves repeatedly.
 */
export const DEFAULT_MOTION: ThemeMotion = {
  fast: '150ms',
  normal: '250ms',
  slow: '400ms',
  beat: '500ms',
  ease: 'cubic-bezier(0.4, 0, 0.2, 1)',
  easeIn: 'cubic-bezier(0.0, 0, 0.2, 1)',
  easeOut: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
};

/**
 * Creates a custom theme from brand colors and configuration.
 *
 * The light/dark palettes follow the Axial-inspired house style (shared
 * spec with apps/docs/app/globals.css): pure-white surfaces and navy ink
 * in light mode; a neutral graphite surface ladder (background < card <
 * popover, matching OpenWork / Open WebUI dark) with crisp borders and a
 * *lightened* primary in dark mode so links AND buttons both clear WCAG AA
 * on dark backgrounds.
 *
 * Hue values are unitless — percent hues invalidate the whole hsl()
 * declaration and silently drop the color.
 *
 * @example
 * ```ts
 * const theme = createTheme({
 *   brandColor: '224 89% 53%',
 *   borderRadius: '0.375rem',
 *   darkMode: true
 * })
 * ```
 */
export function createTheme(config: ThemeConfig = {}): Theme {
  const {
    brandColor = '224 89% 53%',
    borderRadius = '0.375rem',
    darkMode = false,
  } = config;

  const baseColor = brandColor;

  const colors: ThemeColors = {
    // Surfaces
    background: darkMode ? '220 6% 7%' : '0 0% 100%',
    foreground: darkMode ? '220 9% 95%' : '222 85% 7%',

    // Primary (brand-based; derived for dark so light-blue + near-black ink
    // passes AA both as button background and as link text)
    primary: darkMode ? lightenForDark(baseColor) : baseColor,
    'primary-foreground': darkMode ? inkForDark(baseColor) : '0 0% 100%',
    // Text-safe primary: darker on light surfaces (4.5:1 on white and on a
    // primary/10 tint), the already-lightened primary on dark surfaces.
    'primary-ink': darkMode ? lightenForDark(baseColor) : darkenForInk(baseColor),
    // Hover fill: darker on light surfaces, lighter on dark ones. Kept
    // separate from `primary` so `hover:bg-primary-hover` is a real utility.
    'primary-hover': darkMode
      ? shiftLightness(lightenForDark(baseColor), 5)
      : shiftLightness(baseColor, -6),

    // Secondary / muted / accent
    secondary: darkMode ? '220 5% 16%' : '214 45% 96%',
    'secondary-foreground': darkMode ? '220 9% 95%' : '222 47% 11%',
    muted: darkMode ? '220 5% 16%' : '214 40% 96%',
    'muted-foreground': darkMode ? '220 6% 68%' : '219 12% 42%',
    accent: darkMode ? '220 5% 16%' : '214 45% 96%',
    'accent-foreground': darkMode ? '220 9% 95%' : '222 47% 11%',

    // Destructive — dark text carries AA on bg and card; solid fills take ink
    destructive: darkMode ? '0 80% 68%' : '348 68% 43%',
    'destructive-foreground': darkMode ? '220 30% 8%' : '0 0% 100%',

    // Status colors (success / warning / info) — unitless hues.
    // Solid semantic fills carry near-black ink foregrounds: mid-luminance
    // colors cannot hold 4.5:1 against white, and ink-on-color is the
    // Axial house style anyway. Text usage (tints) is the primary path.
    success: darkMode ? '142 62% 52%' : '142 63% 32%',
    'success-foreground': darkMode ? '220 30% 8%' : '0 0% 100%',
    // Ink for success text on a 10% tint: 5.6:1 on light, 7.9:1 on dark card.
    'success-ink': darkMode ? '142 60% 62%' : '142 70% 26%',
    warning: darkMode ? '38 92% 60%' : '38 92% 50%',
    'warning-foreground': '26 83% 14%',
    'warning-ink': darkMode ? '38 92% 62%' : '32 90% 32%',
    info: darkMode ? '190 80% 58%' : '190 76% 38%',
    'info-foreground': darkMode ? '220 30% 8%' : '222 75% 10%',
    'info-ink': darkMode ? '190 80% 62%' : '190 90% 28%',

    // Borders: dark gets a crisp neutral line; inputs read brighter
    border: darkMode ? '220 6% 22%' : '214 28% 89%',
    input: darkMode ? '220 6% 28%' : '214 28% 89%',
    ring: darkMode ? lightenForDark(baseColor) : baseColor,

    // Card / popover: elevated steps above the dark background
    card: darkMode ? '220 5% 12%' : '0 0% 100%',
    'card-foreground': darkMode ? '220 9% 95%' : '222 85% 7%',
    popover: darkMode ? '220 5% 15%' : '0 0% 100%',
    'popover-foreground': darkMode ? '220 9% 95%' : '222 85% 7%',

    // Inverse sections flip the surface ladder: navy in light mode, white in
    // dark mode. Section scopes these tokens onto its subtree.
    inverse: darkMode ? '0 0% 100%' : '222 85% 7%',
    'inverse-foreground': darkMode ? '222 85% 7%' : '0 0% 100%',
    'inverse-muted': darkMode ? '214 40% 94%' : '222 45% 16%',
    'inverse-muted-foreground': darkMode ? '219 12% 38%' : '215 20% 72%',
    'inverse-border': darkMode ? '214 28% 82%' : '222 35% 24%',
    'inverse-card': darkMode ? '0 0% 98%' : '222 45% 12%',
    'inverse-card-foreground': darkMode ? '222 85% 7%' : '0 0% 100%',
    // On an inverse band the normal primary is too dark in light mode; use a
    // lighter brand blue with navy ink so links and filled buttons both pass.
    'inverse-primary': darkMode ? '224 89% 53%' : '224 92% 72%',
    'inverse-primary-foreground': darkMode ? '0 0% 100%' : '222 85% 7%',
  };

  return {
    name: 'custom',
    colors,
    colorScheme: darkMode ? 'dark' : 'light',
    borderRadius,
    radius: {
      lg: borderRadius,
      md: `calc(${borderRadius} - 2px)`,
      sm: `calc(${borderRadius} - 4px)`,
    },
    density: {
      space: config.density === 'compact' ? '0.375rem' : config.density === 'relaxed' ? '0.75rem' : '0.5rem',
      controlHeight: config.density === 'compact' ? '2rem' : config.density === 'relaxed' ? '2.5rem' : '2.25rem',
    },
    motion: {
      ...DEFAULT_MOTION,
      ...config.motion,
      beat: config.motion?.beat ?? DEFAULT_MOTION.beat,
    },
    typography: config.typography,
  };
}

/** Parse a `H S% L%` triplet; null when the input is not a plain HSL triple. */
function parseHsl(value: string): { h: number; s: number; l: number } | null {
  const parts = value.trim().split(/\s+/);
  if (parts.length !== 3) return null;
  const [h, s, l] = parts.map((part) => parseFloat(part));
  if ([h, s, l].some((n) => Number.isNaN(n))) return null;
  return { h, s, l };
}

/**
 * Dark surfaces need a lighter primary (light-blue) so it works as link
 * text on near-black backgrounds; saturation is floored so it stays vivid.
 */
function lightenForDark(hsl: string): string {
  const parsed = parseHsl(hsl);
  if (!parsed) return hsl;
  const light = Math.max(parsed.l, 70);
  const sat = Math.min(95, Math.max(parsed.s, 60));
  return `${Math.round(parsed.h)} ${Math.round(sat)}% ${Math.round(light)}%`;
}

/**
 * Light surfaces need a darker primary for text. Eighteen points below the
 * fill colour clears 4.5:1 on white and on a 10% brand tint for the Utah
 * blue (58% -> 40%); the floor keeps very light brands readable.
 */
function darkenForInk(hsl: string): string {
  const parsed = parseHsl(hsl);
  if (!parsed) return '224 89% 40%';
  const light = Math.min(45, Math.max(30, parsed.l - 18));
  return `${Math.round(parsed.h)} ${Math.round(parsed.s)}% ${Math.round(light)}%`;
}

/** Shift HSL lightness by `delta` points, clamped to 0-100. */
function shiftLightness(hsl: string, delta: number): string {
  const parsed = parseHsl(hsl);
  if (!parsed) return hsl;
  const light = Math.min(100, Math.max(0, parsed.l + delta));
  return `${Math.round(parsed.h)} ${Math.round(parsed.s)}% ${Math.round(light)}%`;
}

/** Matching ink (near-black, lightly tinted) for the light-blue primary. */
function inkForDark(hsl: string): string {
  const parsed = parseHsl(hsl);
  if (!parsed) return '220 30% 8%';
  return `${Math.round(parsed.h)} 30% 8%`;
}

/**
 * Generates CSS variables from a theme for use in CSS-in-JS or stylesheets
 *
 * @param theme - The theme object
 * @returns A string of CSS variable declarations
 *
 * @example
 * ```ts
 * const theme = createTheme({ brandColor: '224 89% 53%' });
 * const cssVars = themeToCssVariables(theme);
 * // Returns: "--background: 0 0% 100%; --foreground: 222 85% 7%; ..."
 * ```
 */
export function themeToCssVariables(theme: Theme): string {
  const vars = Object.entries(theme.colors).map(([key, value]) => {
    const cssVarName = key.replace(/([A-Z])/g, '-$1').toLowerCase();
    return `--${cssVarName}: ${value};`;
  });

  // Native chrome follows the theme, not the OS: an unset color-scheme lets a
  // dark OS preference paint dark scrollbars and form controls in light mode.
  if (theme.colorScheme) {
    vars.unshift(`color-scheme: ${theme.colorScheme};`);
  }

  // Multi-token radius: Tailwind maps rounded-{sm,md,lg} to these variables.
  const radius = theme.radius ?? {
    lg: theme.borderRadius,
    md: `calc(${theme.borderRadius} - 2px)`,
    sm: `calc(${theme.borderRadius} - 4px)`,
  };
  vars.push(`--radius: ${theme.borderRadius};`);
  vars.push(`--radius-lg: ${radius.lg};`);
  vars.push(`--radius-md: ${radius.md};`);
  vars.push(`--radius-sm: ${radius.sm};`);

  // Density tokens: spacing and control sizing.
  const density = theme.density ?? { space: '0.5rem', controlHeight: '2.25rem' };
  vars.push(`--density-space: ${density.space};`);
  vars.push(`--density-control-height: ${density.controlHeight};`);

  // Motion tokens: durations, one shared cadence and easing curves.
  const motion = {
    ...DEFAULT_MOTION,
    ...theme.motion,
    beat: theme.motion?.beat ?? DEFAULT_MOTION.beat,
  };
  vars.push(`--motion-fast: ${motion.fast};`);
  vars.push(`--motion-normal: ${motion.normal};`);
  vars.push(`--motion-slow: ${motion.slow};`);
  vars.push(`--motion-beat: ${motion.beat};`);
  vars.push(`--motion-ease: ${motion.ease};`);
  vars.push(`--motion-ease-in: ${motion.easeIn};`);
  vars.push(`--motion-ease-out: ${motion.easeOut};`);

  // Typography tokens: only emitted when the theme supplies a stack, so the
  // Tailwind fallbacks stay in charge for the house defaults.
  if (theme.typography?.sans) {
    vars.push(`--font-sans-stack: ${theme.typography.sans};`);
  }
  if (theme.typography?.mono) {
    vars.push(`--font-mono-stack: ${theme.typography.mono};`);
  }

  return vars.join('\n  ');
}
