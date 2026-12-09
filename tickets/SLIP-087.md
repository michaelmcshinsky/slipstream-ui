---
id: SLIP-087
title: "Localize the new marketing, data and marketplace surfaces"
epic: 7
priority: P2
estimate_hours: 16
milestone: "M7 Axial adoption"
labels: ["epic:adoption", "type:feature", "p2"]
depends_on: ["SLIP-070", "SLIP-073", "SLIP-075"]
---

**Context.** The new components ship English defaults. Axial serves the U.S. and
Canada, so French is a realistic requirement for public pages and member flows.

**Scope.**
- Route user-facing defaults through `@slipstream-ui/i18n` or documented label props.
- Add French (`fr`) catalogs for marketing, filter, marketplace and form strings.
- Cover number, currency, percent and date formatting in data cards.
- RTL audit for the new components.

**Acceptance criteria**
- [x] No new component hardcodes user-facing copy without a label override.
- [x] `en` and `fr` catalogs reach key parity in CI.
- [x] Currency and percent values format with the active locale.
- [x] Marketing blocks render correctly in RTL.
- [x] Tests cover at least one non-English locale for each surface group.
- [x] Missing keys fall back to English with a development warning.

**Technical notes**
- Reuse `@slipstream-ui/i18n`; do not add a second runtime.
- Keep manifest keys and code samples English.

**Status: Done (2026-12-09).**

- `@slipstream-ui/i18n` gains a French catalog with a `components.*` namespace
  for marketing, filter, marketplace and form labels; `fr` resolution and
  labels are wired into `SUPPORTED_LOCALES`, while `UI_LOCALES` keeps
  half-translated site scaffolding out of the docs switcher.
- `formatCurrency` and `formatPercent` join the Intl helpers; `translate` takes
  an English fallback and warns in development when a key is missing.
- Core label gaps closed: `AnnouncementBar` `label`/`dismissLabel` and
  `PricingTable` `monthlyLabel`/`annualLabel`/`popularLabel`; manifests, docs
  props tables and generated registry/LLM output updated.
- RTL: the new surfaces now use logical spacing/alignment utilities; a source
  test fails on reintroduced `ml-`/`mr-`/`pl-`/`pr-`/`left-`/`right-`/
  `text-left`/`text-right`, and an RTL render test runs axe on marketing
  surfaces.
- Tests: French key parity, per-surface label integration (marketing, filters,
  marketplace, forms), locale currency/percent formatting for data cards,
  fallback warning, RTL source and render guards.
- Docs: `/docs/guides/localization` covers setup, label keys, formatting and
  RTL; added to nav, search and the axe route list.

Verified: typecheck 22/22, lint 12/12, tests 20/20 tasks, build 16/16,
`validate:manifests`, `check:components`, `check:llm`, size audit, docs axe 102
page runs, E2E 19 including French locale resolution. PR #311.
