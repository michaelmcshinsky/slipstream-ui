---
'@slipstream-ui/cli': patch
'@slipstream-ui/i18n': patch
'@slipstream-ui/mcp-server': patch
'@slipstream-ui/registry': patch
'@slipstream-ui/templates': patch
---

Standardize published package manifests: explicit export maps including `./package.json`, `sideEffects: false` for runtime libraries, Node engine metadata for the CLI and MCP server, and verified export targets.
