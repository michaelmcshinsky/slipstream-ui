---
'@slipstream-ui/mcp-server': patch
---

`validate_usage` whole-tree mode now resolves namespace imports (`import * as UI from '@slipstream-ui/core'`), so `<UI.Button>` is validated against the Button manifest instead of being skipped.
