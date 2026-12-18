---
'@slipstream-ui/mcp-server': patch
---

`validate_usage` whole-tree mode now resolves named import aliases, so `import { Button as PrimaryButton } from '@slipstream-ui/core'` validates `<PrimaryButton>` against the Button manifest instead of skipping it.
