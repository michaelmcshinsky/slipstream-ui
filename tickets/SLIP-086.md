---
id: SLIP-086
title: "VPAT/ACR, browser support matrix and 1.0 support policy"
epic: 7
priority: P1
estimate_hours: 18
milestone: "M7 Axial adoption"
labels: ["epic:adoption", "type:docs", "p1"]
depends_on: ["SLIP-084"]
---

**Context.** Finance procurement will ask for accessibility conformance,
browser support and API stability before adopting a public-facing component
library.

**Scope.**
- VPAT 2.5 / ACR for WCAG 2.2 AA.
- Browser support matrix with tested versions.
- 1.0 API freeze and semantic-versioning policy.
- LTS/support window and security response targets.
- Deprecation and codemod policy.
- Public accessibility statement and feedback route.

**Acceptance criteria**
- [x] Every WCAG 2.2 A/AA criterion has a conformance level and evidence link.
- [x] The matrix names exact browser versions and test dates.
- [x] The 1.0 policy states what can break in a minor vs major.
- [x] Support response targets are published.
- [x] A named owner and review date exist for the ACR.
- [x] Docs and README link to all three documents.

**Technical notes**
- Do not claim full conformance without manual screen-reader testing.
- Automated axe results are evidence, not a complete ACR.

**Status: Done (2026-12-09).**

- ACR at `/accessibility/conformance`: VPAT 2.5 (WCAG edition) with all 55 WCAG
  2.2 Level A (31) and AA (24) criteria, each with a conformance level,
  remarks and evidence links. Data lives in `apps/docs/lib/acr.ts`; a test
  locks the criterion counts, uniqueness, WCAG 2.2 additions and that every
  row has evidence. Owner (Michael McShinsky), report date, last review and
  next review (2027-06-09) are published on the page, with a feedback route
  to GitHub issues and the contact form. Known limitations state plainly that
  manual NVDA/JAWS/VoiceOver testing is pending, which is why AT-dependent
  criteria are reported as Partially Supports.
- Browser matrix at `/accessibility/browser-support`: exact engine builds come
  from `playwright-core/browsers.json` via `scripts/generate-browser-support.ts`
  (Chromium 159.0.8154.6, Firefox 159.0, WebKit 27.2 with Playwright 1.65.2),
  verified 2026-12-09. Edge, Firefox ESR, iOS/Android and Samsung Internet are
  "Expected" (same engines, no dedicated CI build); IE11 is "Not supported".
  The claims are backed by a new cross-browser suite
  (`tests/browser-support`, 5 journeys x 3 engines) that CI runs on every pull
  request.
- Stability policy at `/docs/versioning`: public API definition, a
  major/minor/patch table (what can break in each), deprecation and codemod
  rules, the support window (latest minor fully supported, previous major gets
  security fixes for six months), and security response targets (72h
  acknowledgement, 14-day assessment, 7/30/90-day fixes by severity).
  `SECURITY.md` now publishes the same targets and links the policy.
- Discoverability: README links all three documents; the accessibility
  statement links the ACR and matrix; the policy is in the docs sidebar,
  search index, sitemap, axe route list and route smoke list.
- Tests: ACR coverage test, browser-version drift test against Playwright's
  manifest, cross-browser Playwright project (Chromium, Firefox, WebKit) and
  an E2E check that the ACR and matrix render the expected levels and versions.

Verified: typecheck 22/22, lint 12/12, tests 20/20 tasks (docs 112), docs build
16/16, `pnpm test:browsers` 15/15, docs axe 106 page runs with 0 violations,
<<<<<<< HEAD
<<<<<<< HEAD
route smoke 178 routes, E2E 20. PR #313.
=======
route smoke 178 routes, E2E 20.
>>>>>>> feat/accessibility-conformance
=======
route smoke 178 routes, E2E 20.
>>>>>>> feat/storybook-catalog
