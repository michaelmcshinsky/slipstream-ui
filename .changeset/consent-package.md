---
'@slipstream-ui/core': minor
---

Consent package completion (SLIP-079): `ConsentProvider` shares one `useConsent` decision via context (`useConsentContext`), `ConsentPreferencesDialog` edits per-category toggles through `consent.set`, and `ConsentScript` injects scripts only while a category is granted. `useConsent` gains `version` (re-prompt on policy change) and a pluggable `storage` adapter. Component count is now 132.
