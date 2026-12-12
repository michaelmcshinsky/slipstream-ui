---
'@slipstream-ui/mcp-server': patch
---

`validate_usage` whole-tree mode now reports a hallucinated component tag when its name is within a small edit distance of a real export, instead of silently skipping it: `<Buton>` comes back as an error whose fix renames it to `<Button>`, and namespace usage gets the same treatment (`<UI.Buton>` → `<UI.Button>`). The issue is reported at file level, counts toward `valid`, and leaves genuinely custom tags and local namespaces alone. The tool description and MCP docs now describe the checks that exist, and `docs/MCP-TRUST.md` documents the remaining limits: only close matches are caught, and there is still no parent/child composition rule.
