---
'@slipstream-ui/core': patch
---

Document the props `IconButton` inherits from `Button` (`variant`, `asChild`, `loading`, `loadingLabel`) in its manifest. The drift checker now resolves `Omit<XProps, ...>` and `extends XProps` references against the other component's manifest, so inherited props can no longer be missing from an agent-facing spec.
