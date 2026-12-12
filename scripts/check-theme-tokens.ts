#!/usr/bin/env node
/**
 * Fails when the theme contract drifts between three places:
 *
 * 1. Tailwind mappings (`var(--token)`) must point at a variable
 *    `createTheme()` emits, unless the Tailwind value supplies a fallback.
 *    A bare reference to an unemitted variable compiles to invalid CSS and
 *    silently drops the utility.
 * 2. Every hand-written token sheet (docs, app, playground, starter) must
 *    define every color token the theme emits, in both the light and dark
 *    blocks. Missing tokens make component utilities such as
 *    `text-primary-ink` inherit their parent color instead.
 * 3. Variable names that a third party supplies (Radix) are allowlisted
 *    below with the reason.
 *
 * Run: pnpm check:theme (also part of validate:manifests / CI).
 */
import fs from 'node:fs';
import path from 'node:path';
import { createTheme, themeToCssVariables } from '../packages/themes/src/create-theme';
import { darkTheme, defaultTheme } from '../packages/themes/src/presets';

const ROOT = path.resolve(__dirname, '..');

/** Files that map CSS variables into Tailwind utilities. */
const REFERENCE_FILES = [
  'packages/themes/tailwind-preset.cjs',
  'packages/themes/tailwind-v4.css',
  'tooling/tailwind-config/tailwind.config.js',
];

/** Variables supplied at runtime by a component library, not by a theme. */
const EXTERNAL_VARIABLES: Record<string, string> = {
  'radix-accordion-content-height': 'Radix measures the open panel and writes this variable',
};

/** Hand-written copies of the token contract that consumers read and copy. */
const TOKEN_SHEETS = [
  'apps/docs/app/globals.css',
  'apps/app/src/styles/globals.css',
  'apps/playground/src/index.css',
  'apps/starters/ai-chat/app/globals.css',
];

type Violation = { message: string; source?: string };

function read(relative: string): string {
  return fs.readFileSync(path.join(ROOT, relative), 'utf8');
}

function emittedVariables(theme: Parameters<typeof themeToCssVariables>[0]): Set<string> {
  return new Set(
    Array.from(themeToCssVariables(theme).matchAll(/--([a-z0-9-]+)\s*:/g)).map((match) => match[1])
  );
}

/**
 * Collect bare `var(--name)` references. `var(--name, fallback)` is safe by
 * definition, so references with a second argument are ignored.
 */
function bareReferences(source: string): string[] {
  const names: string[] = [];
  for (const match of source.matchAll(/var\(--([a-z0-9-]+)\s*([,)])/g)) {
    if (match[2] === ',') continue;
    names.push(match[1]);
  }
  return names;
}

/** Extract a CSS rule body by selector, balancing braces. */
function cssBlock(source: string, selector: string): string {
  const start = source.indexOf(selector);
  if (start === -1) return '';
  const open = source.indexOf('{', start);
  if (open === -1) return '';
  let depth = 0;
  for (let index = open; index < source.length; index += 1) {
    if (source[index] === '{') depth += 1;
    if (source[index] === '}') {
      depth -= 1;
      if (depth === 0) return source.slice(open + 1, index);
    }
  }
  return '';
}

function definedTokens(block: string): Set<string> {
  return new Set(
    Array.from(block.matchAll(/--([a-z0-9-]+)\s*:/g)).map((match) => match[1])
  );
}

const violations: Violation[] = [];
const emitted = new Set([...emittedVariables(defaultTheme), ...emittedVariables(darkTheme)]);

for (const file of REFERENCE_FILES) {
  for (const name of bareReferences(read(file))) {
    if (emitted.has(name) || name in EXTERNAL_VARIABLES) continue;
    violations.push({
      message: `var(--${name}) has no fallback and createTheme() does not emit it`,
      source: file,
    });
  }
}

const lightColors = Object.keys(createTheme().colors);
const darkColors = Object.keys(createTheme({ darkMode: true }).colors);

let sheetsChecked = 0;
for (const sheet of TOKEN_SHEETS) {
  const source = read(sheet);
  const lightBlock = cssBlock(source, ':root {');
  const darkBlock = cssBlock(source, '.dark {');

  if (!lightBlock) violations.push({ message: 'could not find the :root token block', source: sheet });
  if (!darkBlock) violations.push({ message: 'could not find the .dark token block', source: sheet });

  const lightTokens = definedTokens(lightBlock);
  const darkTokens = definedTokens(darkBlock);
  for (const name of lightColors) {
    if (!lightTokens.has(name)) violations.push({ message: `light theme is missing --${name}`, source: sheet });
  }
  for (const name of darkColors) {
    if (!darkTokens.has(name)) violations.push({ message: `dark theme is missing --${name}`, source: sheet });
  }
  sheetsChecked += 1;
}

if (violations.length > 0) {
  console.error('Theme contract drift:');
  for (const violation of violations) {
    console.error(`  ${violation.source ? `${violation.source}: ` : ''}${violation.message}`);
  }
  console.error(
    '\nEmit the token from createTheme(), add a fallback to the Tailwind value, or define it in the token sheet.'
  );
  process.exit(1);
}

console.log(
  `Theme contract: ${emitted.size} emitted variables, ${lightColors.length} light / ${darkColors.length} dark color tokens across ${sheetsChecked} token sheets.`
);
