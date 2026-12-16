#!/usr/bin/env node
/**
 * Architecture guardrails for the workspace.
 *
 * Libraries live or die by their boundaries. This check keeps the published
 * package manifests, export maps and cross-package imports consistent so a
 * local refactor cannot silently ship a broken package or a dependency cycle.
 *
 * Checks:
 *  - public package metadata (license, repository, entry points, exports,
 *    files, publishConfig, sideEffects for runtime libraries)
 *  - export targets exist after a build (and always for root-level assets)
 *  - every @slipstream-ui/* import in package source is declared and follows
 *    the intended layer direction (core/themes/registry are leaves; ai and
 *    templates may depend on core; CLI and MCP server consume registry)
 *  - component directories have a barrel and are re-exported from the package
 *    entry point
 *
 * Run: pnpm check:architecture (also part of validate:manifests / CI).
 */
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const ROOT = path.resolve(__dirname, '..');
const PACKAGES_DIR = path.join(ROOT, 'packages');

type PackageJson = {
  name: string;
  version: string;
  private?: boolean;
  license?: string;
  description?: string;
  sideEffects?: boolean;
  main?: string;
  types?: string;
  exports?: Record<string, string | Record<string, string>>;
  files?: string[];
  publishConfig?: { access?: string; provenance?: boolean };
  repository?: { url?: string; directory?: string };
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  optionalDependencies?: Record<string, string>;
};

const ALLOWED_INTERNAL: Record<string, string[]> = {
  '@slipstream-ui/core': [],
  '@slipstream-ui/themes': [],
  '@slipstream-ui/registry': [],
  '@slipstream-ui/i18n': ['@slipstream-ui/core'],
  '@slipstream-ui/ai': ['@slipstream-ui/core'],
  '@slipstream-ui/templates': ['@slipstream-ui/core'],
  '@slipstream-ui/cli': ['@slipstream-ui/registry'],
  '@slipstream-ui/mcp-server': ['@slipstream-ui/registry'],
  '@slipstream-ui/db': [],
  '@slipstream-ui/newsletter': ['@slipstream-ui/db'],
};

const SEMVER = /^\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?$/;

const failures: string[] = [];
let publicCount = 0;

function readJson<T>(file: string): T {
  return JSON.parse(fs.readFileSync(file, 'utf8')) as T;
}

function walkSource(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return walkSource(full);
    return /\.(ts|tsx)$/.test(entry.name) ? [full] : [];
  });
}

/**
 * Read real module references with the TypeScript parser instead of regex so
 * package names inside comments, documentation strings and generated CSS
 * templates never count as dependencies.
 */
function importSpecifiers(file: string, source: string): string[] {
  const found = new Set<string>();
  const sourceFile = ts.createSourceFile(
    file,
    source,
    ts.ScriptTarget.Latest,
    true,
    file.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS
  );
  const add = (specifier: string) => {
    if (!specifier.startsWith('@slipstream-ui/')) return;
    const name = specifier.split('/').slice(0, 2).join('/');
    found.add(name);
  };
  const visit = (node: ts.Node) => {
    if (
      (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) &&
      node.moduleSpecifier &&
      ts.isStringLiteral(node.moduleSpecifier)
    ) {
      add(node.moduleSpecifier.text);
    } else if (
      ts.isCallExpression(node) &&
      node.arguments.length > 0 &&
      ts.isStringLiteral(node.arguments[0]) &&
      (node.expression.kind === ts.SyntaxKind.ImportKeyword ||
        (ts.isIdentifier(node.expression) && node.expression.text === 'require'))
    ) {
      add(node.arguments[0].text);
    } else if (ts.isImportTypeNode(node) && ts.isLiteralTypeNode(node.argument) && ts.isStringLiteral(node.argument.literal)) {
      add(node.argument.literal.text);
    }
    ts.forEachChild(node, visit);
  };
  visit(sourceFile);
  return [...found];
}

function exportTargets(exportsField: Record<string, string | Record<string, string>>): string[] {
  const targets: string[] = [];
  for (const [key, value] of Object.entries(exportsField)) {
    if (key.includes('*')) continue;
    const entries = typeof value === 'string' ? [value] : Object.values(value);
    for (const target of entries) {
      if (typeof target === 'string' && target.startsWith('./')) targets.push(target);
    }
  }
  return targets;
}

const manifestDirs = fs
  .readdirSync(PACKAGES_DIR, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && fs.existsSync(path.join(PACKAGES_DIR, entry.name, 'package.json')))
  .map((entry) => entry.name)
  .sort();

for (const dirName of manifestDirs) {
  const pkgDir = path.join(PACKAGES_DIR, dirName);
  const pkg = readJson<PackageJson>(path.join(pkgDir, 'package.json'));
  const isPublic = !pkg.private;
  if (isPublic) publicCount += 1;

  if (!/^@slipstream-ui\/[a-z0-9-]+$/.test(pkg.name)) {
    failures.push(`${dirName}: package name "${pkg.name}" must be scoped @slipstream-ui/*`);
  }
  if (!SEMVER.test(pkg.version ?? '')) failures.push(`${dirName}: version "${pkg.version}" is not semver`);

  if (isPublic) {
    if (pkg.license !== 'MIT') failures.push(`${dirName}: public package must declare license MIT`);
    if (!pkg.description || !pkg.description.trim()) failures.push(`${dirName}: missing description`);
    if (pkg.repository?.directory !== `packages/${dirName}`) {
      failures.push(`${dirName}: repository.directory must be packages/${dirName}`);
    }
    if (!pkg.publishConfig || pkg.publishConfig.access !== 'public' || pkg.publishConfig.provenance !== true) {
      failures.push(`${dirName}: publishConfig must set access=public and provenance=true`);
    }
    if (!pkg.main || !pkg.types) failures.push(`${dirName}: main and types entry points are required`);
    if (!Array.isArray(pkg.files) || !pkg.files.includes('dist')) {
      failures.push(`${dirName}: files must include dist`);
    }
    const isCliOrServer = pkg.name === '@slipstream-ui/cli' || pkg.name === '@slipstream-ui/mcp-server';
    if (!isCliOrServer && pkg.sideEffects !== false) {
      failures.push(`${dirName}: runtime library must declare sideEffects: false`);
    }
    const rootExport = pkg.exports?.['.'];
    if (!pkg.exports || !rootExport) {
      failures.push(`${dirName}: missing exports["."] map`);
    } else {
      const conditions = typeof rootExport === 'string' ? { default: rootExport } : rootExport;
      if (!conditions.types) failures.push(`${dirName}: exports["."] needs a types condition`);
      if (!conditions.import && !conditions.require && !conditions.default) {
        failures.push(`${dirName}: exports["."] needs import, require or default`);
      }
    }
    if (pkg.exports?.['./package.json'] !== './package.json') {
      failures.push(`${dirName}: exports should expose ./package.json`);
    }
    if (!pkg.exports?.['.']) {
      failures.push(`${dirName}: missing root export`);
    } else if (fs.existsSync(path.join(pkgDir, 'dist'))) {
      for (const target of exportTargets(pkg.exports)) {
        if (target.startsWith('./dist/') && !fs.existsSync(path.join(pkgDir, target))) {
          failures.push(`${dirName}: export target ${target} does not exist (run the package build)`);
        }
      }
    }
  }

  // Cross-package import boundaries: every internal import must be declared
  // in package.json and allowed by the layer table.
  const declared = new Set<string>([
    ...Object.keys(pkg.dependencies ?? {}),
    ...Object.keys(pkg.devDependencies ?? {}),
    ...Object.keys(pkg.peerDependencies ?? {}),
    ...Object.keys(pkg.optionalDependencies ?? {}),
  ]);
  const allowed = new Set(ALLOWED_INTERNAL[pkg.name] ?? []);
  for (const file of walkSource(path.join(pkgDir, 'src'))) {
    const source = fs.readFileSync(file, 'utf8');
    for (const specifier of importSpecifiers(file, source)) {
      if (specifier === pkg.name) {
        failures.push(`${path.relative(ROOT, file)}: package imports itself via its public name`);
        continue;
      }
      if (!declared.has(specifier)) {
        failures.push(`${path.relative(ROOT, file)}: imports ${specifier} without declaring it in package.json`);
      }
      if (!allowed.has(specifier)) {
        failures.push(
          `${path.relative(ROOT, file)}: layer violation (${pkg.name} may not depend on ${specifier})`
        );
      }
    }
  }

  // Component directories must have a barrel and be re-exported from the
  // package root (the public API should never silently drop a component).
  if (dirName === 'core' || dirName === 'ai') {
    const componentsDir = path.join(pkgDir, 'src', 'components');
    const entryFile = path.join(pkgDir, 'src', 'index.ts');
    const entry = fs.existsSync(entryFile) ? fs.readFileSync(entryFile, 'utf8') : '';
    const exportedDirs = new Set(
      [...entry.matchAll(/export\s+(?:\*|\{[^}]*\})\s+from\s+['"]\.\/components\/([^'"]+)['"]/g)].map(
        (match) => match[1].replace(/\/index(?:\.tsx?)?$/, '')
      )
    );
    for (const entryDir of fs.readdirSync(componentsDir, { withFileTypes: true })) {
      if (!entryDir.isDirectory()) continue;
      const barrel = path.join(componentsDir, entryDir.name, 'index.ts');
      if (!fs.existsSync(barrel) && !fs.existsSync(path.join(componentsDir, entryDir.name, 'index.tsx'))) {
        failures.push(`${dirName}: component directory ${entryDir.name} has no barrel index`);
      }
      if (!exportedDirs.has(entryDir.name)) {
        failures.push(`${dirName}: component directory ${entryDir.name} is not re-exported from src/index.ts`);
      }
    }
  }
}

if (failures.length > 0) {
  console.error('Architecture check failed:\n');
  for (const failure of failures) console.error(`  - ${failure}`);
  process.exit(1);
}

console.log(
  `Architecture check passed: ${manifestDirs.length} workspace packages, ${publicCount} public packages, boundaries and exports consistent.`
);
