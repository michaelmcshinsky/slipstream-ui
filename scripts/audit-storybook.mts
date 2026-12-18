#!/usr/bin/env node
/**
 * Run axe-core against every built Storybook story and write a committed
 * report. The catalog is served by scripts/serve-storybook.mjs so modules load
 * over HTTP, then each story iframe is audited at the WCAG 2.2 AA tag set.
 */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { chromium } from '@playwright/test';

const root = path.resolve(import.meta.dirname, '..');
const storybookDir = path.join(root, 'apps', 'docs', 'storybook-static');
const indexFile = path.join(storybookDir, 'index.json');
const reportFile = path.join(root, 'reports', 'storybook-a11y.md');
const port = 6007;
const base = `http://localhost:${port}`;
const requireFromDocs = createRequire(path.join(root, 'apps', 'docs', 'package.json'));
const { source: axeSource } = requireFromDocs('axe-core');

if (!fs.existsSync(indexFile)) {
  console.error('Storybook index.json not found. Build Storybook first.');
  process.exit(1);
}

<<<<<<< HEAD
type StoryEntry = { id: string; title: string; name: string; type?: string };
type AxeViolation = {
  id: string;
  impact: string | null;
  help: string;
  nodes: { target: string[]; html: string; failureSummary?: string }[];
};
type StoryAuditResult = { story: StoryEntry; violations: AxeViolation[] };

const index = JSON.parse(fs.readFileSync(indexFile, 'utf8')) as { entries?: Record<string, StoryEntry> };
=======
const index = JSON.parse(fs.readFileSync(indexFile, 'utf8'));
>>>>>>> feat/storybook-catalog
const stories = Object.values(index.entries ?? {}).filter((entry) => entry.type === 'story');

const server = spawn(process.execPath, [path.join(root, 'scripts', 'serve-storybook.mjs')], {
  env: { ...process.env, STORYBOOK_PORT: String(port) },
  stdio: 'ignore',
});

async function waitForServer() {
  for (let attempt = 0; attempt < 50; attempt += 1) {
    try {
      const response = await fetch(`${base}/index.json`);
      if (response.ok) return;
    } catch {
      // Not listening yet.
    }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error('Storybook static server did not start');
}

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
<<<<<<< HEAD
const results: StoryAuditResult[] = [];
let cursor = 0;

async function auditStory(story: StoryEntry): Promise<StoryAuditResult> {
=======
const results = [];
let cursor = 0;

async function auditStory(story) {
>>>>>>> feat/storybook-catalog
  const page = await context.newPage();
  try {
    await page.goto(`${base}/iframe.html?id=${encodeURIComponent(story.id)}&viewMode=story`, {
      waitUntil: 'networkidle',
      timeout: 30_000,
    });
    await page.waitForFunction(
      () => {
        const root = document.querySelector('#storybook-root');
        return Boolean(root && root.childElementCount > 0);
      },
      undefined,
      { timeout: 15_000 }
    );
    await page.addScriptTag({ content: axeSource });
    const violations = await page.evaluate(async () => {
      // @ts-expect-error injected by addScriptTag
      const results = await window.axe.run(document, {
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] },
        resultTypes: ['violations'],
      });
<<<<<<< HEAD
      return results.violations.map(
        (violation: {
          id: string;
          impact: string | null;
          help: string;
          nodes: { target: string[]; html: string; failureSummary?: string }[];
        }) => ({
          id: violation.id,
          impact: violation.impact,
          help: violation.help,
          nodes: violation.nodes.map((node) => ({
            target: node.target,
            html: node.html,
            failureSummary: node.failureSummary,
          })),
        })
      );
=======
      return results.violations.map((violation) => ({
        id: violation.id,
        impact: violation.impact,
        help: violation.help,
        nodes: violation.nodes.map((node) => ({
          target: node.target,
          html: node.html,
          failureSummary: node.failureSummary,
        })),
      }));
>>>>>>> feat/storybook-catalog
    });
    return { story, violations };
  } finally {
    await page.close();
  }
}

async function worker() {
  while (cursor < stories.length) {
    const story = stories[cursor];
    cursor += 1;
    results.push(await auditStory(story));
  }
}

try {
  await waitForServer();
  await Promise.all(Array.from({ length: 4 }, () => worker()));
} finally {
  await context.close();
  await browser.close();
  server.kill();
}

results.sort((a, b) => a.story.id.localeCompare(b.story.id));
const failures = results.filter((result) => result.violations.length > 0);
const lines = [
  '# Storybook accessibility report',
  '',
  `- Generated: ${new Date().toISOString()}`,
  `- Stories audited: ${results.length}`,
  `- Violation groups: ${failures.reduce((sum, result) => sum + result.violations.length, 0)}`,
  `- Result: ${failures.length === 0 ? 'every story satisfies the WCAG 2.2 A/AA axe rules.' : 'violations found.'}`,
  '',
  '## Violations',
  '',
];

if (failures.length === 0) {
  lines.push('None.');
} else {
  for (const failure of failures) {
    lines.push(`### ${failure.story.title} / ${failure.story.name}`, '', `\`${failure.story.id}\``, '');
    for (const violation of failure.violations) {
      lines.push(`- **${violation.id}** (${violation.impact}): ${violation.help}`);
      for (const node of violation.nodes) {
        lines.push(`  - \`${node.target.join(' ')}\`: ${node.failureSummary ?? node.html}`);
      }
    }
    lines.push('');
  }
}

fs.mkdirSync(path.dirname(reportFile), { recursive: true });
fs.writeFileSync(reportFile, `${lines.join('\n')}\n`);
console.log(`Storybook axe audit: ${results.length} stories, ${failures.length} failing.`);
if (failures.length > 0) process.exit(1);
