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

<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> fix/mcp-tool-surface
  it('lists every MCP tool on the agent guide and the MCP reference', () => {
    const toolsDir = join(ROOT, 'packages', 'mcp-server', 'src', 'tools');
    const toolNames = readdirSync(toolsDir)
      .filter((file) => file.endsWith('.ts') && !file.endsWith('.test.ts'))
      .flatMap((file) => {
        const source = readFileSync(join(toolsDir, file), 'utf8');
        const match = /definition:\s*\{\s*name:\s*'([a-z_]+)'/.exec(source);
        return match ? [match[1]] : [];
      });
    expect(toolNames.length).toBeGreaterThanOrEqual(9);

    for (const page of [
      'apps/docs/app/docs/guides/agent-integration/page.tsx',
      'apps/docs/app/docs/mcp/page.tsx',
    ]) {
      const source = readFileSync(join(ROOT, page), 'utf8');
      expect(
        toolNames.filter((name) => !source.includes(name)),
        `${page} must document every tool`
      ).toEqual([]);
      expect(source, `${page} must not hardcode a tool count`).not.toMatch(
        /\b(?:six|6)\s+(?:MCP\s+)?tools\b/i
      );
    }
  });

<<<<<<< HEAD
=======
>>>>>>> docs/public-accuracy
=======
>>>>>>> fix/mcp-tool-surface
  it('does not hardcode a stale component-page count in the docs-site blurb', () => {
    const readme = readFileSync(join(ROOT, 'README.md'), 'utf8');
    // The old hand-written "80 component pages" drifted from 153 actual pages.
    expect(readme).not.toMatch(/\b\d+\s+component pages\b/);
  });
});
