import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const DOCS = join(__dirname, '..');
const read = (relative: string) => readFileSync(join(DOCS, relative), 'utf8');

const PUBLIC_DOCS = [
  'app/docs/installation/page.tsx',
  'app/docs/cli/page.tsx',
  'app/docs/mcp/page.tsx',
  'app/docs/guides/ide-setup/page.tsx',
  'app/docs/guides/agent-integration/page.tsx',
  'lib/docs-copy/getting-started.ts',
  'lib/marketing/home-extras.ts',
  'lib/marketing/en.ts',
];

describe('published documentation snippets', () => {
  it('never publishes CSS lengths with a space before the unit', () => {
    // A legacy install example shipped `--radius: 0.375 rem;`, which browsers ignore.
    const badLength = /--[a-z0-9-]+:\s*[^;\n'"`]*\b\d+(?:\.\d+)?\s+(?:rem|em|px|%)\s*;/i;
    for (const file of PUBLIC_DOCS) {
      expect(read(file), file).not.toMatch(badLength);
    }
  });

  it('uses only the current CLI package in public install docs', () => {
    const staleCommand = /\bnpx\s+slipstream-ui(?:@latest)?\b|\bslipstream-ui\s+(?:init|add|list|diff)\b/;
    for (const file of PUBLIC_DOCS) {
      expect(read(file), file).not.toMatch(staleCommand);
    }
  });

  it('describes what CLI init actually does', () => {
    const installation = read('app/docs/installation/page.tsx');
    expect(installation).toContain('does <strong>not</strong> install npm packages or add components');
    expect(installation).toContain('--defaults');
    expect(installation).toContain('To undo initialization');
    // The earlier copy claimed init installed packages and added base components.
    expect(installation).not.toContain('<li>Install the required packages</li>');
    expect(installation).not.toContain('<li>Add base components to your project</li>');
  });
});
