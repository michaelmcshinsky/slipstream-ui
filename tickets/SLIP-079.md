---
id: SLIP-079
title: "Consent package: provider, cookie banner, preferences and script gating"
epic: 7
priority: P0
estimate_hours: 14
milestone: "M7 Axial adoption"
labels: ["epic:adoption", "type:feature", "p0"]
depends_on: []
---

**Context.** Every consumer rebuilds cookie consent, category preferences, and
consent-gated script loading. Getting the order wrong leaks analytics before
consent.

**Status: Done (2026-12-05).** ConsentBanner + useConsent shipped earlier
(PR #230); this completes the package via PR #275 — ConsentProvider +
useConsentContext, ConsentPreferencesDialog, ConsentScript, and
useConsent version/storage options. Component count 129 -> 132.

**Scope.**
- `ConsentProvider` (categories, version, expiry, storage adapter).
- `CookieBanner` (accept/reject/manage, accessible dialog semantics).
- `ConsentPreferences` (per-category toggles, save/reject).
- `ConsentScript` / `useConsent` (load only after the category is granted).

**Acceptance criteria**

- [x] No script loads before consent.
- [x] Consent is versioned and re-prompted when the version changes.
- [x] Banner and preferences are keyboard operable and screen-reader labelled.
- [x] Storage is pluggable (cookie/localStorage) and documented.
- [x] Manifests, tests, axe, docs, registry/LLM output.

**Out of scope.** A specific analytics vendor.
