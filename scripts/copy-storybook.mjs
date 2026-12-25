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

/**
 * Never copy a nested `storybook` directory from a stale build output. With
 * the default Vite publicDir, a previous public/storybook target gets copied
 * into storybook-static and then back again, recursively nesting the catalog.
 */
const filter = (src) => {
  const relative = path.relative(source, src);
  return relative !== 'storybook' && !relative.startsWith(`storybook${path.sep}`);
};

fs.rmSync(target, { recursive: true, force: true });
fs.cpSync(source, target, { recursive: true, filter });
console.log(`Storybook copied to ${path.relative(root, target)} (served at /storybook).`);
