---
id: SLIP-084
title: "Storybook, visual regression and published accessibility report"
epic: 7
priority: P1
estimate_hours: 18
milestone: "M7 Axial adoption"
labels: ["epic:adoption", "type:test", "p1"]
depends_on: ["SLIP-070"]
---

**Context.** Design and QA cannot review 91 components without reading code.
Adoption stalls at design review when there is no browsable catalog or visual
regression safety net.

**Scope.**
- Public Storybook with every core and AI component.
- Stories generated from manifests or colocated story files.
- Playwright visual regression for light, dark and inverse surfaces.
- Published axe report per story.
- Chromatic or a self-hosted snapshot alternative; choose the lower-cost path.

**Acceptance criteria**
- [x] Every manifest has at least one story.
- [x] CI fails on visual diff beyond the agreed threshold.
- [x] CI fails on new axe violations.
- [x] Storybook builds in CI and deploys to a stable URL.
- [x] Docs link to the matching Storybook story from each component page.
- [x] Reduced-motion and RTL stories exist for overlays and forms.

**Technical notes**
- Do not gate the main build on Storybook until the catalog is complete.
- Keep snapshots deterministic: fixed fonts, viewport and theme.

**Status: Done (2026-12-09).**

Chose self-hosted Storybook over Chromatic: no per-snapshot billing, the
catalog ships with the docs deploy, and Playwright already exists in the repo.

- Catalog: Storybook 11 (`@storybook/react-vite` + `@storybook/addon-a11y`) in
  `apps/docs`. `scripts/generate-stories.ts` emits one story per manifest from
  the existing docs demo (152 stories; a missing demo fails the build), plus
  `Rtl` and `ReducedMotion` stories for the 36 nav Form/Overlay components.
  The Surface/Direction/Motion toolbar reviews any story on light, dark and
  inverse surfaces.
- Stable URL: the docs build runs `build:storybook`, copies the output into
  `apps/docs/public/storybook`, and `/storybook` redirects to
  `index.html` (relative asset paths stay intact). Storybook pages get a
  same-origin framing CSP; the rest of the site keeps `frame-ancestors 'none'`.
- Report: `scripts/audit-storybook.mts` runs axe (WCAG 2.2 A/AA) against every
  story over HTTP and writes `reports/storybook-a11y.md`. Current run: 224
  stories, 0 violations. It exits non-zero on any violation.
- Visual regression: Playwright snapshots six representative stories across
  light, dark and inverse (18 baselines). `maxDiffPixelRatio` 0.1, animations
  disabled, 1280x900, reduced-motion emulated. Windows and Linux baselines are
  committed; the Linux set is generated in the pinned Playwright Docker image
  so CI compares like with like.
- Docs: every component page header links to its story via the committed
  `lib/storybook-stories.generated.ts` map, which stays correct when the
  registry slug differs from the manifest display name (`sources` →
  `components-molecule-source-sources--default`).
- Fixes: the report surfaced five real contrast failures, now token-correct —
  `Figure` credit, disabled `ListItem`, `PromoCard` brand text, `Calendar` and
  `MonthSchedule` outside days.
- CI: `pnpm audit:stories` and `pnpm test:storybook` are blocking steps after
  the build (which produces `storybook-static`); the report ships as an
  artifact. Storybook remains out of the lint/type/test build graph except for
  the docs build that publishes it.

Verified: typecheck 22/22, lint 12/12, tests 20/20 tasks (docs 102), build
16/16, `pnpm audit:stories` 224 stories / 0 violations, `pnpm test:storybook`
18/18 on Windows and in the Linux image, docs axe 102 page runs, route smoke
176 routes, E2E 19. PR #312.
