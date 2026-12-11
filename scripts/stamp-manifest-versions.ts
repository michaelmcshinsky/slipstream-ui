#!/usr/bin/env node
/**
 * Stamp every source manifest with its package version.
 *
 * Release flow: changesets bump package.json, then this script writes the same
 * version into src/manifests/*.manifest.json. The registry generator also
 * stamps payloads, so both surfaces stay aligned.
 */
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const packages = [
  { name: '@slipstream-ui/core', dir: path.join(root, 'packages', 'core') },
  { name: '@slipstream-ui/ai', dir: path.join(root, 'packages', 'ai') },
];

let updated = 0;
for (const { name, dir } of packages) {
  const version = JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf8')).version;
  const manifestDir = path.join(dir, 'src', 'manifests');
  if (!fs.existsSync(manifestDir)) continue;

  for (const file of fs.readdirSync(manifestDir).filter((entry) => entry.endsWith('.json'))) {
    const manifestPath = path.join(manifestDir, file);
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    if (manifest.version === version) continue;
    manifest.version = version;
    fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
    updated += 1;
  }
  console.log(`${name}: ${version}`);
}

console.log(`Updated ${updated} manifest version(s).`);

// The MCP registry descriptor is a second published surface for the same
// package; keep its version and the nested package entry in lockstep so a
// version PR cannot ship a stale server.json.
const mcpDir = path.join(root, 'packages', 'mcp-server');
const serverPath = path.join(mcpDir, 'server.json');
if (fs.existsSync(serverPath)) {
  const mcpVersion = JSON.parse(fs.readFileSync(path.join(mcpDir, 'package.json'), 'utf8')).version as string;
  const server = JSON.parse(fs.readFileSync(serverPath, 'utf8')) as {
    version?: string;
    packages?: { identifier?: string; version?: string }[];
  };
  let changed = false;
  if (server.version !== mcpVersion) {
    server.version = mcpVersion;
    changed = true;
  }
  for (const entry of server.packages ?? []) {
    if (entry.identifier === '@slipstream-ui/mcp-server' && entry.version !== mcpVersion) {
      entry.version = mcpVersion;
      changed = true;
    }
  }
  if (changed) {
    fs.writeFileSync(serverPath, `${JSON.stringify(server, null, 2)}\n`);
    console.log(`mcp-server/server.json: ${mcpVersion}`);
  }
}
