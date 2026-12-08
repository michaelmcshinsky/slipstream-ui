---
id: SLIP-074
title: "Charts package with accessible bar, line, area, sparkline and table fallback"
epic: 7
priority: P0
estimate_hours: 28
milestone: "M7 Axial adoption"
labels: ["epic:adoption", "type:feature", "p0"]
depends_on: ["SLIP-070"]
---

**Context.** Dashboards need charts that match the design system and remain
accessible without a canvas-only implementation.

**Scope.**
- New `@slipstream-ui/charts` package (or a core subpath).
- `BarChart`, `LineChart`, `AreaChart`, `Sparkline`.
- Shared axes, grid, legend, tooltip, and empty/loading states.
- A data-table fallback and a screen-reader summary.
- Token-driven colors, including a categorical palette.

**Acceptance criteria**

- [x] Charts render with SVG (no canvas-only output).
- [x] Every chart has an accessible name, summary, and table fallback.
- [x] Keyboard focus reaches data points or a data table.
- [x] Responsive at 320/768/1280; no horizontal overflow.
- [x] Light/dark tokens and reduced motion.
- [x] Manifests, tests, axe, docs, registry/LLM output.
- [x] Bundle budget recorded; no chart library dependency unless justified.

**Out of scope.** Real-time streaming charts.

**Status: Done (2026-12-08).** Shipped as core subpath exports (no separate
package): BarChart, LineChart, AreaChart, Sparkline over shared
`utils/charts` geometry — token categorical palette, nice-number ticks,
null-gap path splitting, ResizeObserver width, figure/figcaption chrome,
role=img summaries, and a native `<details>` data-table fallback per chart.
31 tests incl. jest-axe; manifests, docs pages/demos, nav/search, changeset.
Component count 137 -> 141. PR #298; bundle audit-sizes budget bumped
(index.mjs 419.4 KB raw / 86.4 KB gzip).
