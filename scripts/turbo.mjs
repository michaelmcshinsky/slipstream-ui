#!/usr/bin/env node

// Run the native Turborepo binary directly instead of going through the
// `turbo` JS wrapper. On Windows, Turbo 2.11.13+ makes that wrapper take over
// Ctrl+C when stdin is a TTY inside an npm/pkg script, and that path crashes
// in Git Bash/mintty before Turbo starts (exit 0xC0000409).

import { spawn } from 'node:child_process'
import { createRequire } from 'node:module'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const require = createRequire(resolve(root, 'package.json'))
const platform = process.platform === 'win32' ? 'windows' : process.platform
const arch = process.arch === 'x64' ? '64' : process.arch
const ext = platform === 'windows' ? '.exe' : ''
const turboDir = dirname(require.resolve('turbo/package.json'))
const binary = require.resolve(`@turbo/${platform}-${arch}/bin/turbo${ext}`, {
  paths: [turboDir, root],
})

const child = spawn(binary, process.argv.slice(2), {
  stdio: 'inherit',
  env: process.env,
})

child.on('error', (error) => {
  console.error(error)
  process.exit(1)
})

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal)
    return
  }
  process.exit(code ?? 1)
})
