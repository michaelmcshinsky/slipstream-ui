---
id: SLIP-085
title: "Tailwind v4 real-app certification and RSC/no-JS compatibility matrix"
epic: 7
priority: P1
estimate_hours: 14
milestone: "M7 Axial adoption"
labels: ["epic:adoption", "type:test", "p1"]
depends_on: ["SLIP-070"]
---

**Context.** Tailwind v4 is compiled against component sources but not certified
in a real Next or Vite build. There is also no per-component RSC/no-JS table.

**Scope.**
- Add a real Next.js App Router fixture on Tailwind v4.
- Add a real Vite fixture on Tailwind v4.
- Keep the v3 fixtures.
- Publish a component compatibility table: RSC-safe, client-only, no-JS fallback.
- Add inverse-tone and dark-mode fixtures.

**Acceptance criteria**
- [x] Both v4 fixtures build in CI.
- [x] The v3 fixtures still build.
- [x] Charts, marketing blocks and overlays render in each fixture.
- [x] The compatibility table is generated from source annotations or tests.
- [x] Docs state the exact supported React, Next, Vite and Tailwind versions.
- [x] No `@ts-ignore` or unsupported peer suppression is used to pass.

**Technical notes**
- The fixture should import published package entry points, not source paths.
- Add a `pnpm verify:tailwind-v4:apps` command.

**Status: Done (2026-12-09).**

- `tests/tailwind-v4-next`: Next 16 App Router app on Tailwind 4 via
  `@tailwindcss/postcss`, consuming `@slipstream-ui/core` and
  `@slipstream-ui/themes` entry points. Static pages render Hero, FeatureGrid,
  StatBand, Testimonial, PricingTable, an inverse band, BarChart, Dialog and
  Menu; `/dark` scopes the dark tokens.
- `tests/tailwind-v4-vite`: Vite 8 + React fixture on Tailwind 4 via
  `@tailwindcss/vite`, rendering marketing blocks, chart, Dialog, inverse band
  and dark/inverse token surfaces.
- `pnpm verify:tailwind-v4:apps` builds both, asserts the emitted CSS contains
  `bg-card`, `bg-inverse`, `dark`, `text-muted-foreground` and
  `border-border`, and asserts the marketing/chart/overlay render markers.
- `pnpm generate:compatibility` scans each manifest's source for a client
  directive and writes `apps/docs/lib/runtime-compatibility.generated.ts`
  (152 components: 78 RSC-safe, 74 client-only, 44 with partial native markup,
  30 requiring JS). CI regenerates it and fails on drift.
- `/docs/compatibility` now lists exact tested versions, adds the generated
  client-only table and updates the RSC claim; the Tailwind v4 guide no longer
  says real app builds are unverified. The v3 path stays covered by
  `verify:consumer`, `verify:tailwind3` and the existing apps.

Verified: typecheck 22/22, lint 12/12, tests 20/20 tasks, build 16/16,
`verify:tailwind-v4:apps`, `validate:manifests`, size audit, docs axe 100 page
runs and 18 E2E. PR #310.
