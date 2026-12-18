'use client';

import { useEffect, useRef, useState } from 'react';
import { Avatar, AvatarFallback, Badge, Button, Input, Spinner } from '@slipstream-ui/core';
import { VERSION } from '@/lib/version';
import {
  defaultTheme,
  darkTheme,
  violetTheme,
  violetDarkTheme,
  zincTheme,
  zincDarkTheme,
  consoleTheme,
  consoleDarkTheme,
} from '@slipstream-ui/themes';
import type { Theme } from '@slipstream-ui/themes';

type Preset = { name: string; light: Theme; dark: Theme };

const PRESETS: Preset[] = [
  { name: 'Default', light: defaultTheme, dark: darkTheme },
  { name: 'Violet', light: violetTheme, dark: violetDarkTheme },
  { name: 'Zinc', light: zincTheme, dark: zincDarkTheme },
  { name: 'Console', light: consoleTheme, dark: consoleDarkTheme },
];

const MOTION_VARS = [
  '--motion-fast',
  '--motion-normal',
  '--motion-slow',
  '--motion-beat',
  '--motion-ease',
  '--motion-ease-in',
  '--motion-ease-out',
];
const DENSITY_VARS = ['--density-space', '--density-control-height'];
const TYPOGRAPHY_VARS = ['--font-sans-stack', '--font-mono-stack'];

/** The CSS custom properties a preset sets, so "Reset" can clear exactly those. */
function appliedVars(theme: Theme): string[] {
  const colorVars = Object.keys(theme.colors).map((k) => `--${k}`);
  return [
    ...colorVars,
    '--radius',
    '--radius-lg',
    '--radius-md',
    '--radius-sm',
    ...(theme.motion ? MOTION_VARS : []),
    ...(theme.density ? DENSITY_VARS : []),
    ...(theme.typography ? TYPOGRAPHY_VARS : []),
  ];
}

function applyThemeToElement(element: HTMLElement, theme: Theme) {
  // Clear the optional families first: switching from Console back to Default
  // must drop the monospace stacks instead of inheriting them.
  [...MOTION_VARS, ...DENSITY_VARS, ...TYPOGRAPHY_VARS].forEach((name) => {
    element.style.removeProperty(name);
  });
<<<<<<< HEAD
<<<<<<< HEAD
<<<<<<< HEAD
  // Native chrome (scrollbars, form controls) follows the preset, not the
  // site: without this the Console preview keeps light-mode inputs.
  element.style.colorScheme = theme.colorScheme ?? '';
=======
>>>>>>> feat/console-theme
=======
>>>>>>> feat/ops-console-demo
=======
  // Native chrome (scrollbars, form controls) follows the preset, not the
  // site: without this the Console preview keeps light-mode inputs.
  element.style.colorScheme = theme.colorScheme ?? '';
>>>>>>> fix/theme-switcher-semantics

  Object.entries(theme.colors).forEach(([key, value]) => {
    element.style.setProperty(`--${key}`, value ?? '');
  });
  const radius = theme.radius;
  if (radius) {
    element.style.setProperty('--radius', theme.borderRadius ?? '');
    element.style.setProperty('--radius-lg', radius.lg);
    element.style.setProperty('--radius-md', radius.md);
    element.style.setProperty('--radius-sm', radius.sm);
  }
  if (theme.density) {
    element.style.setProperty('--density-space', theme.density.space);
    element.style.setProperty('--density-control-height', theme.density.controlHeight);
  }
  if (theme.motion) {
    element.style.setProperty('--motion-fast', theme.motion.fast);
    element.style.setProperty('--motion-normal', theme.motion.normal);
    element.style.setProperty('--motion-slow', theme.motion.slow);
    element.style.setProperty('--motion-beat', theme.motion.beat ?? '500ms');
    element.style.setProperty('--motion-ease', theme.motion.ease);
    element.style.setProperty('--motion-ease-in', theme.motion.easeIn);
    element.style.setProperty('--motion-ease-out', theme.motion.easeOut);
  }
  if (theme.typography?.sans) {
    element.style.setProperty('--font-sans-stack', theme.typography.sans);
  }
  if (theme.typography?.mono) {
    element.style.setProperty('--font-mono-stack', theme.typography.mono);
  }
}

/**
 * Live theme showcase: switch between the shipped presets and watch real
 * components re-theme instantly via CSS variables. Each preset has a light
 * and dark variant; the correct one is applied based on the `.dark` class on <html>.
 *
 * Variables are set on this component's subtree, never on `:root`: a demo
 * must not leak its palette (and its contrast values) into the whole site or
 * survive client-side navigation.
 */
export function ThemeShowcase() {
  const [active, setActive] = useState<string>('Default');
  const [isDark, setIsDark] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Sync with the `.dark` class toggled by the navbar / pre-paint script.
  useEffect(() => {
    const read = () => setIsDark(document.documentElement.classList.contains('dark'));
    read();
    const observer = new MutationObserver(read);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  // Re-apply the paired variant whenever dark mode or the active preset changes.
  useEffect(() => {
    const container = containerRef.current;
    const preset = PRESETS.find((entry) => entry.name === active);
    if (container && preset) {
      applyThemeToElement(container, isDark ? preset.dark : preset.light);
    }
  }, [active, isDark]);

  function resetTheme() {
    const container = containerRef.current;
    const preset = PRESETS.find((entry) => entry.name === active);
    if (container && preset) {
      appliedVars(preset.light).forEach((name) => container.style.removeProperty(name));
      container.style.colorScheme = '';
    }
    setActive('');
  }

  return (
<<<<<<< HEAD
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> fix/theme-switcher-semantics
    <div
      ref={containerRef}
      data-theme-demo=""
      className="font-sans rounded-xl border border-border bg-card p-6 shadow-sm"
    >
<<<<<<< HEAD
=======
    <div ref={containerRef} className="font-sans rounded-xl border border-border bg-card p-6 shadow-sm">
>>>>>>> feat/console-theme
=======
    <div ref={containerRef} className="font-sans rounded-xl border border-border bg-card p-6 shadow-sm">
>>>>>>> feat/ops-console-demo
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-sm font-semibold">Try the shipped themes</h3>
        <div role="group" aria-label="Theme preset" className="flex flex-wrap gap-1 rounded-lg border border-border p-1">
=======
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-sm font-semibold">Try the shipped themes</h3>
        <div role="group" aria-label="Theme preset" className="flex gap-1 rounded-lg border border-border p-1">
>>>>>>> fix/theme-switcher-semantics
          {PRESETS.map(({ name }) => (
            <button
              key={name}
              type="button"
              aria-pressed={active === name}
              onClick={() => setActive(name)}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                active === name ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {name}
            </button>
          ))}
          <button
            type="button"
            aria-pressed={active === ''}
            onClick={resetTheme}
            className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
              active === '' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Reset
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Button>Get started</Button>
        <Button variant="outline">Docs</Button>
        <Badge>Streaming</Badge>
        <Badge variant="secondary">v{VERSION}</Badge>
        <Avatar>
          <AvatarFallback>AI</AvatarFallback>
        </Avatar>
        <Input placeholder="Type a message." className="max-w-52" aria-label="Theme demo input" />
        <Spinner size="sm" />
      </div>

      <p className="mt-5 text-xs text-muted-foreground">
        One <code className="rounded bg-muted px-1 font-mono">createTheme()</code> call emits every CSS variable -
        components re-theme instantly, no rebuild. Each preset ships a dark variant that follows the site&apos;s{' '}
        <code className="rounded bg-muted px-1 font-mono">.dark</code> class.
      </p>
    </div>
  );
}
