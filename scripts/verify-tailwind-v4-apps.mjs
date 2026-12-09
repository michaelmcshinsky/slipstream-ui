#!/usr/bin/env node
/**
 * Real-app certification for Tailwind CSS 4.
 *
 * Builds the Next.js App Router fixture and the Vite fixture against the
 * published package entry points (`@slipstream-ui/core`,
 * `@slipstream-ui/themes`), then checks that each build emitted the semantic
 * token utilities and rendered the marketing blocks, chart and overlay
 * markers. The Tailwind 3 path stays covered by `verify:consumer` and
 * `verify:tailwind3`.
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const selectors = ['.bg-card', '.bg-inverse', '.dark', '.text-muted-foreground', '.border-border'];
const nextMarkers = ['Next.js App Router on Tailwind CSS 4', 'Revenue by quarter', 'Tailwind v4 dialog', 'Inverse surfaces'];
const viteMarkers = ['Vite + React on Tailwind CSS 4', 'Signups by month', 'Inverse band'];

function run(command, args) {
  console.log(`$ ${command} ${args.join(' ')}`);
  execFileSync(command, args, {
    cwd: root,
    stdio: 'inherit',
    shell: process.platform === 'win32',
    timeout: 600_000,
  });
}

function walk(dir, predicate, files = []) {
  if (!fs.existsSync(dir)) return files;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, predicate, files);
    else if (predicate(entry.name)) files.push(full);
  }
  return files;
}

function readAll(files) {
  return files.map((file) => fs.readFileSync(file, 'utf8')).join('\n');
}

function checkCss(label, css) {
  const missing = selectors.filter((selector) => !css.includes(selector));
  if (missing.length) throw new Error(`${label} CSS is missing: ${missing.join(', ')}`);
  console.log(`${label}: ${selectors.length} semantic selectors present`);
}

function checkMarkers(label, text, markers) {
  const missing = markers.filter((marker) => !text.includes(marker));
  if (missing.length) throw new Error(`${label} output is missing markers: ${missing.join(', ')}`);
  console.log(`${label}: ${markers.length} render markers present`);
}

run('pnpm', ['--filter', '@slipstream-ui/tailwind-v4-next', 'build']);
run('pnpm', ['--filter', '@slipstream-ui/tailwind-v4-vite', 'build']);

const nextCss = readAll(walk(path.join(root, 'tests/tailwind-v4-next/.next/static'), (name) => name.endsWith('.css')));
const nextOutput = readAll(
  walk(path.join(root, 'tests/tailwind-v4-next/.next'), (name) => name.endsWith('.js') || name.endsWith('.html'))
);
checkCss('Next.js fixture', nextCss);
checkMarkers('Next.js fixture', nextOutput, nextMarkers);
if (!fs.existsSync(path.join(root, 'tests/tailwind-v4-next/.next/BUILD_ID'))) {
  throw new Error('Next.js fixture did not produce .next/BUILD_ID');
}

const viteCss = readAll(walk(path.join(root, 'tests/tailwind-v4-vite/dist'), (name) => name.endsWith('.css')));
const viteOutput = readAll(walk(path.join(root, 'tests/tailwind-v4-vite/dist'), (name) => name.endsWith('.js')));
checkCss('Vite fixture', viteCss);
checkMarkers('Vite fixture', viteOutput, viteMarkers);

console.log('Tailwind v4 app certification passed (Next.js App Router + Vite).');
