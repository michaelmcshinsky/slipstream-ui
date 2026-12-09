# Compatibility matrix

**Last verified:** 2026-12-09
**Rule:** a cell is **tested** only when a CI job or a committed test proves it.
Everything else is **expected** (peer range / documented) or **unsupported**.

| Surface | Version | Status | Evidence |
|---|---|---|---|
| React | 19.x | **Tested** | every app, the component suites and both v4 fixtures run React 19.3.1 |
| React | 18.x | Expected | peer range `^18.0.0 \|\| ^19.0.0`; no dedicated fixture yet |
| React DOM | 19.x | **Tested** | same as React 19 |
| Next.js (App Router) | 16.x | **Tested** | `apps/docs`, `apps/app` and `tests/tailwind-v4-next` build on Next 16 |
| Next.js | 14 / 15 | Expected | App Router APIs used are stable; no fixture |
| Vite | 8.x | **Tested** | `apps/playground` and `tests/tailwind-v4-vite` build |
| Tailwind CSS | 3.4 | **Tested** | all v3 apps plus `pnpm verify:tailwind3` and `verify:consumer` in CI |
| Tailwind CSS | 4.x | **Tested** | `pnpm verify:tailwind-v4` compiles the theme; `pnpm verify:tailwind-v4:apps` builds a real Next App Router and Vite app |
| Radix UI primitives | current | **Tested** | component test suites (Dialog, Select, Popover, Toast, …) |
| React Server Components | Next 16 | **Tested** | 78 components have no client directive (`pnpm generate:compatibility`); the Next fixture renders them in a static build |
| Node.js | ≥ 20.9 | **Tested** | CI runs Node 22 |
| pnpm | 8.15 | **Tested** | CI `pnpm/action-setup@v5` |
| npm / yarn / bun | current | Expected | packages publish standard ESM/CJS; no CI matrix |

## Tailwind v4 setup

```css
@import "tailwindcss";
@import "@slipstream-ui/themes/tailwind-v4.css";

@source "../../node_modules/@slipstream-ui/core/dist";
@source "../../node_modules/@slipstream-ui/ai/dist";

/* Optional: animated overlays */
@plugin "tailwindcss-animate";
```

See [tailwind-v4-audit.md](./tailwind-v4-audit.md) for the full inventory and known risks.

## What is not claimed

- React 18 and Next 14/15 are **not** certified by CI yet. React Server
  Components are covered by the Next 16 Tailwind v4 fixture and the generated
  runtime table.
- Browser support follows the applications' browserslist; the library ships no
  polyfills.
- Accessibility is verified by `jest-axe` and keyboard tests, not by a formal
  VPAT or screen-reader certification.
