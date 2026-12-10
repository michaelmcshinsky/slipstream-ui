#!/usr/bin/env node
/** Copy the built Storybook into the docs public folder so it deploys at /storybook. */
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const source = path.join(root, 'apps', 'docs', 'storybook-static');
const target = path.join(root, 'apps', 'docs', 'public', 'storybook');

if (!fs.existsSync(path.join(source, 'index.html'))) {
  console.error('Storybook build not found. Run the storybook build first.');
  process.exit(1);
}

fs.rmSync(target, { recursive: true, force: true });
fs.cpSync(source, target, { recursive: true });
console.log(`Storybook copied to ${path.relative(root, target)} (served at /storybook).`);
