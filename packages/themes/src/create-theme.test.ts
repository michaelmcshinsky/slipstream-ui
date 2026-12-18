import { describe, expect, it } from 'vitest';
import { createTheme, themeToCssVariables } from './create-theme';

describe('themeToCssVariables', () => {
  it('emits color-scheme so native chrome follows the theme', () => {
    expect(themeToCssVariables(createTheme())).toContain('color-scheme: light;');
    expect(themeToCssVariables(createTheme({ darkMode: true }))).toContain('color-scheme: dark;');
  });

  it('puts color-scheme first so it applies to the selector', () => {
    expect(themeToCssVariables(createTheme()).startsWith('color-scheme: light;')).toBe(true);
  });

  it('still emits the token variables', () => {
    const css = themeToCssVariables(createTheme());
    expect(css).toContain('--background:');
    expect(css).toContain('--primary:');
  });

  it('emits the motion contract including the shared beat', () => {
    const css = themeToCssVariables(createTheme());
    expect(css).toContain('--motion-fast: 150ms;');
    expect(css).toContain('--motion-normal: 250ms;');
    expect(css).toContain('--motion-slow: 400ms;');
    expect(css).toContain('--motion-beat: 500ms;');
    expect(css).toContain('--motion-ease: cubic-bezier(0.4, 0, 0.2, 1);');
  });

  it('overrides individual motion tokens and keeps the rest', () => {
    const theme = createTheme({ motion: { slow: '600ms', beat: '750ms' } });
    expect(theme.motion?.slow).toBe('600ms');
    expect(theme.motion?.beat).toBe('750ms');
    expect(theme.motion?.fast).toBe('150ms');
    expect(theme.motion?.easeOut).toBe('cubic-bezier(0.34, 1.56, 0.64, 1)');

    const css = themeToCssVariables(theme);
    expect(css).toContain('--motion-slow: 600ms;');
    expect(css).toContain('--motion-beat: 750ms;');
    expect(css).toContain('--motion-fast: 150ms;');
  });

<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> fix/theme-token-drift
  it('emits a primary hover fill that differs from the base fill', () => {
    const light = createTheme();
    expect(light.colors['primary-hover']).toBe('224 89% 47%');
    expect(themeToCssVariables(light)).toContain('--primary-hover: 224 89% 47%;');

    const dark = createTheme({ darkMode: true });
    expect(dark.colors['primary-hover']).toBe('224 89% 75%');
    expect(themeToCssVariables(dark)).toContain('--primary-hover: 224 89% 75%;');
  });

<<<<<<< HEAD
=======
>>>>>>> feat/motion-tokens
=======
>>>>>>> fix/theme-token-drift
  it('falls back to the house beat when a theme omits it', () => {
    const theme = createTheme();
    expect(themeToCssVariables({ ...theme, motion: { ...theme.motion!, beat: undefined } })).toContain(
      '--motion-beat: 500ms;'
    );
  });
});
