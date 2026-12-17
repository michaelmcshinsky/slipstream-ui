---
'@slipstream-ui/core': minor
'@slipstream-ui/ai': minor
'@slipstream-ui/registry': patch
'@slipstream-ui/mcp-server': minor
---

Declare manifest-level validation rules and evaluate them in `validate_usage`:

- Add an optional `validationRules` array to the manifest schema (`accessibleName`, `nonEmpty`, `conflict`, `requiresWhen`, `minimum`, `nonEmptyChildren`) and validate its structure in `validate-manifests`.
- Teach `validate_usage` to parse static JSX literals (strings, numbers, booleans, arrays, objects) and evaluate the declared rules generically, skipping dynamic expressions conservatively. It now catches missing accessible labels on Input, Select, Switch, Progress and Dialog; empty labels and names; contradictory state pairs on Message, Reasoning, PromptInput, Confirmation and Select multi-value; missing completed/failed tool-call payloads; empty streaming content and conversations; and impossible counts.
- Add rules to 21 core and AI manifests, update Input examples with accessible labels, and align the failed ToolCall example with the error payload the alert renders.
- Correct benchmark fixtures to the components' real prop contracts and regenerate ground truth; mock benchmark is 100% recall, 100% precision, 0 false positives, 100% repair success (70 attempted) on the 100 reviewed static fixtures.
