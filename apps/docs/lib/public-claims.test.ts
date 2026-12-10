import { describe, expect, it } from 'vitest';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = join(__dirname, '..', '..', '..');

type PackageJson = { name: string; private?: boolean };

function publishedPackages(): PackageJson[] {
  return readdirSync(join(ROOT, 'packages'))
    .map((dir) => join(ROOT, 'packages', dir, 'package.json'))
    .filter((file) => existsSync(file))
    .map((file) => JSON.parse(readFileSync(file, 'utf8')) as PackageJson)
    .filter((pkg) => !pkg.private && pkg.name.startsWith('@slipstream-ui/'));
}

describe('public package claims', () => {
  it('names every published package in README and llms.txt', () => {
    const readme = readFileSync(join(ROOT, 'README.md'), 'utf8');
    const llms = readFileSync(join(ROOT, 'llms.txt'), 'utf8');
    const packages = publishedPackages();
    expect(packages.length).toBeGreaterThanOrEqual(8);
    expect(packages.filter((pkg) => !readme.includes(pkg.name)).map((pkg) => pkg.name)).toEqual([]);
    expect(packages.filter((pkg) => !llms.includes(pkg.name)).map((pkg) => pkg.name)).toEqual([]);
  });

  it('does not hardcode a stale component-page count in the docs-site blurb', () => {
    const readme = readFileSync(join(ROOT, 'README.md'), 'utf8');
    // The old hand-written "80 component pages" drifted from 153 actual pages.
    expect(readme).not.toMatch(/\b\d+\s+component pages\b/);
  });
});
