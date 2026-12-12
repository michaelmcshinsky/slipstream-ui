#!/usr/bin/env node
/**
 * Fails when component source animates without a reduced-motion escape hatch.
 *
 * The motion contract: interaction feedback may move, but every animation must
 * collapse to an instant state when the user asks for less motion. Tailwind's
 * `motion-reduce:` variant is the mechanism; JS-timed transitions must read
 * `prefers-reduced-motion` directly (see Accordion).
 *
 * Enforced rules:
 * - Looping animations (`animate-spin|pulse|ping|bounce`) and transform/layout
 *   transitions need `motion-reduce:animate-none` or
 *   `motion-reduce:transition-none` in the same class list.
 * - Files that use entrance/exit animations (`animate-in`, `animate-out`) need
 *   a reduced-motion guard somewhere in the file, because overlays split the
 *   guard and the animation across conditional class strings.
 *
 * Run: pnpm check:motion (also part of validate:manifests / CI).
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(__dirname, '..');
const ROOTS = [
  path.join(ROOT, 'packages', 'core', 'src', 'components'),
  path.join(ROOT, 'packages', 'ai', 'src', 'components'),
];

/** Continuous motion: the utilities that keep moving while rendered. */
const LOOP_ANIMATION = /\banimate-(?:spin|pulse|ping|bounce)\b/;
/** Transitions that move or resize something rather than fading a color. */
const TRANSFORM_TRANSITION =
  /\btransition-(?:transform|all)\b|\btransition-\[[^\]]*(?:grid-template|height|width|top|left|right|bottom|transform|scale|rotate|translate)[^\]]*\]/;
/** Overlays split the guard from the animation across conditional strings. */
const OVERLAY_ANIMATION = /\banimate-(?:in|out)\b/;

const LOOP_GUARD = 'motion-reduce:animate-none';
const TRANSITION_GUARD = 'motion-reduce:transition-none';

type Violation = { file: string; line: number; rule: string; source: string };

function walk(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(full);
    return /\.tsx?$/.test(entry.name) && !/\.test\.tsx?$/.test(entry.name) ? [full] : [];
  });
}

const violations: Violation[] = [];
for (const root of ROOTS) {
  for (const file of walk(root)) {
    const relative = path.relative(ROOT, file).split(path.sep).join('/');
    const source = fs.readFileSync(file, 'utf8');
    const lines = source.split(/\r?\n/);
    const hasAnimationGuard = source.includes(LOOP_GUARD);

    lines.forEach((line, index) => {
      if (/^\s*(?:\*|\/\/|\/\*)/.test(line)) return;
      if (LOOP_ANIMATION.test(line) && !line.includes(LOOP_GUARD)) {
        violations.push({ file: relative, line: index + 1, rule: LOOP_GUARD, source: line.trim() });
      }
      if (TRANSFORM_TRANSITION.test(line) && !line.includes(TRANSITION_GUARD)) {
        violations.push({ file: relative, line: index + 1, rule: TRANSITION_GUARD, source: line.trim() });
      }
    });

    if (OVERLAY_ANIMATION.test(source) && !hasAnimationGuard) {
      const line = lines.findIndex((candidate) => OVERLAY_ANIMATION.test(candidate));
      violations.push({
        file: relative,
        line: line + 1,
        rule: LOOP_GUARD,
        source: lines[line].trim(),
      });
    }
  }
}

if (violations.length > 0) {
  console.error('Animated component source without a reduced-motion guard.');
  console.error(
    'Add motion-reduce:animate-none / motion-reduce:transition-none to the same class list,'
  );
  console.error('or read prefers-reduced-motion before running JS-timed transitions.\n');
  for (const violation of violations) {
    console.error(`  ${violation.file}:${violation.line}  needs ${violation.rule}`);
    console.error(`    ${violation.source}`);
  }
  process.exit(1);
}

console.log('Motion compliance: every animation has a reduced-motion guard.');
