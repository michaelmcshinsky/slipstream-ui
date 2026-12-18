---
'@slipstream-ui/core': patch
'@slipstream-ui/ai': patch
---

Add `secondaryExports` to the `app-shell`, `toast` and `source` manifests so props documented for a sibling component in the same directory (`Sidebar`, toast options, `Sources`) are no longer required when validating the primary export. This makes valid `<AppShell>`, `<ToastProvider>` and `<Source>` usage pass `validate_usage`.
