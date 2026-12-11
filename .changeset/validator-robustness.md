---
'@slipstream-ui/mcp-server': patch
---

Make `validate_usage` reliable on real files: ignore JSX in line/block comments, quoted strings and template literals (comment and docs code samples), skip components the file defines locally or imports from a non-Slipstream module, ignore generic type arguments such as `DataTableColumn<Conversation>`, skip abbreviated `...` samples, treat spreads as opaque for required-prop checks, and stop requiring props owned by a secondary export (`Sidebar` on `AppShell`).
