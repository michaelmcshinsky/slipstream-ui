import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { validateUsageTool } from './validate-usage';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..', '..');

describe('validate_usage manifest examples', () => {
  it('every example that renders its manifest root passes validation', async () => {
    const dirs = ['packages/core/src/manifests', 'packages/ai/src/manifests'];
    const failures: string[] = [];
    let checked = 0;

    for (const dir of dirs) {
      const manifestDir = path.join(REPO_ROOT, dir);
      for (const file of fs.readdirSync(manifestDir).filter((name) => name.endsWith('.manifest.json'))) {
        const manifest = JSON.parse(fs.readFileSync(path.join(manifestDir, file), 'utf8')) as {
          id: string;
          exportName?: string;
          name: string;
          examples?: { title: string; code: string }[];
        };
        const exportName = manifest.exportName ?? manifest.name.replace(/\s/g, '');
        const rootPattern = new RegExp(`<${exportName}(?=[\\s/>])`);

        for (const example of manifest.examples ?? []) {
          // Examples that only show hooks or secondary exports are partial by
          // design, and `...` placeholder tags are abbreviated docs samples.
          if (!rootPattern.test(example.code)) continue;
          if (/<[A-Z][A-Za-z0-9]*\s+\.\.\./.test(example.code)) continue;

          checked += 1;
          const result = await validateUsageTool.handler({
            componentId: manifest.id,
            code: example.code,
          } as never);
          const payload = JSON.parse(result.content[0].text) as {
            valid: boolean;
            issues?: { message: string }[];
          };
          if (!payload.valid) {
            const issues = (payload.issues ?? []).map((issue) => issue.message).join('; ');
            failures.push(`${manifest.id} :: ${example.title}: ${issues}`);
          }
        }
      }
    }

    expect(checked).toBeGreaterThan(100);
    expect(failures).toEqual([]);
  });
});
