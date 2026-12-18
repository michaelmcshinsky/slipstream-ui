# Slipstream UI — Agent Guidelines

Rules for AI agents working **in this repository** (not consuming the library).

## Project overview

Slipstream UI is an AI-first React component library. Every component ships a machine-readable `COMPONENT_MANIFEST`; the same manifests power the docs, the shadcn-compatible registry, the LLM markdown routes and the MCP server.

## Repository architecture

pnpm workspace + Turborepo. Work only in this checkout (`D:/Projects/slipstream-ui`). **Never** edit the stale copies at `D:/Projects/_modernization/slipstream-ui` or `D:/Documents/Projects/slipstream-ui`.

- `packages/core` (`@slipstream-ui/core`) - atoms, molecules, overlays, forms, data display, app/marketing chrome, content typography
- `packages/ai` (`@slipstream-ui/ai`) - 17 AI chat/agent components (depends on core)
- `packages/themes` (`@slipstream-ui/themes`) - `createTheme()` + presets + CSS-variable contract
- `packages/i18n` (`@slipstream-ui/i18n`) - locale provider, message catalogs, formatters and RTL support
- `packages/cli` (`@slipstream-ui/cli`) - `init` / `add` / `list` / `diff` / `blocks` / `recipes` / `validate` (bundles registry)
- `packages/registry` (`@slipstream-ui/registry`) - manifest-registry resolution, blocks and page recipes used by CLI + MCP
- `packages/templates` (`@slipstream-ui/templates`) - typed page templates, route builders and CMS adapters
- `packages/mcp-server` (`@slipstream-ui/mcp-server`) - nine MCP tools (bundles registry)
- `packages/db`, `packages/newsletter` - private app-support packages (not published)
- `apps/docs` - Next.js 16 App Router docs + marketing site (built with the library)
- `apps/app` - reference dashboard (auth, billing, admin)
- `apps/playground` - Vite sandbox
- `tooling/*` - shared Tailwind preset, ESLint, TypeScript, Vitest configs (private)
- `scripts/*` - manifest validation, architecture checks, registry/LLM generation, package audit, publish wrapper

## Adding a component (the pipeline)

1. **Source** — `packages/<pkg>/src/components/<dir>/<Name>.tsx`
   - `type`, never `interface`; no `any` (use `unknown` + guards)
   - `'use client'` only when the component uses hooks/handlers
   - export from the directory's `index.ts` and add `export * from './components/<dir>'` to `src/index.ts`
2. **Manifest** — `src/manifests/<id>.manifest.json`
   - Must document **every non-inherited prop** declared by any `*Props` type in that directory (the drift checker is directory-scoped)
   - Sections: description, designIntent, props, examples, antiPatterns, accessibility, contentGuidelines, compositionRules, relatedComponents
3. **Tests** — colocated `<Name>.test.tsx`: behavior, keyboard/interaction where relevant, and a `jest-axe` assertion
4. **Docs** — `apps/docs/app/docs/components/<slug>/page.tsx` (server, exports metadata) + `demo.tsx` (`'use client'` when interactive)
   - add the entry to `apps/docs/lib/nav.ts` and `apps/docs/lib/search-index.ts`
5. **Generate** — `pnpm generate:registry` and `pnpm generate:llm-docs` (updates `/registry`, `/llm`, `llms.txt`, README stats, `lib/component-count.ts`)
6. **Verify** — `pnpm validate:manifests` (schema + TS↔manifest drift), then the full gate below

## Commands

```bash
pnpm install
pnpm dev
pnpm build
pnpm typecheck
pnpm lint
pnpm test
pnpm validate:manifests
pnpm check:architecture # package metadata, exports, layer boundaries, barrels
pnpm typecheck:scripts  # root scripts TypeScript gate (also part of pnpm typecheck)
pnpm generate:registry
pnpm generate:llm-docs
pnpm test:e2e        # built docs on :3114
pnpm generate:stories # one Storybook story per manifest (+ RTL/reduced-motion for forms/overlays)
pnpm audit:stories   # axe over every built story -> reports/storybook-a11y.md
pnpm test:storybook  # Storybook visual snapshots (light, dark, inverse)
pnpm test:browsers   # cross-browser journeys (Chromium, Firefox, WebKit) against the built docs
pnpm check:tokens    # no hardcoded palette colors in component source
pnpm check:motion    # every animation has a reduced-motion guard
<<<<<<< HEAD
<<<<<<< HEAD
pnpm check:theme     # token sheets and Tailwind mappings match createTheme()
=======
>>>>>>> feat/motion-tokens
=======
pnpm check:theme     # token sheets and Tailwind mappings match createTheme()
>>>>>>> fix/theme-token-drift
pnpm check:release   # site release notes match packages + release.json
```

Site audits (production build required):

```bash
pnpm --filter slipstream-ui-docs build
pnpm --filter slipstream-ui-docs start -- -p 3111
pnpm --filter slipstream-ui-docs audit:a11y http://localhost:3111
pnpm --filter slipstream-ui-docs smoke:routes http://localhost:3111
pnpm --filter slipstream-ui-docs audit:dark -- http://localhost:3111
pnpm --filter slipstream-ui-docs audit:perf http://localhost:3111
```

`audit:a11y` runs axe-core over 13 routes in light and dark mode and exits non-zero on WCAG 2.2 A/AA violations. `audit:dark` derives a route from every core and AI manifest plus the docs/marketing routes, forces the `.dark` theme, verifies the theme applied, runs axe, flags large light surfaces, and writes `reports/dark-mode-audit.md` plus per-route screenshots. `audit:perf` reports Lighthouse mobile scores plus LCP/CLS/TBT.

Note: app package names are unscoped (`slipstream-ui-docs`, `slipstream-app`), so `--filter` needs the real name.

## Styling and theming

- Tailwind CSS **3.4** with `tooling/tailwind-config`; dark mode via `.dark` and CSS variables
- Use semantic tokens (`bg-card`, `text-muted-foreground`, `border-border`). Never hardcode palette colors. `pnpm check:tokens` enforces this in CI; the only allowlisted exception is the Button `contrast`/`onDark` variant.
- Status text on a neutral surface uses `text-success` / `text-warning-ink` / `text-info-ink` / `text-destructive`; the solid `-foreground` tokens are only valid on top of their matching fill. `--primary` is tuned to clear 4.5:1 on tinted surfaces.
- Never set theme variables on `document.documentElement` from a demo/component - scope them to the demo container (see `ThemeShowcase`), or they leak site-wide.
- Dynamic class names are purged: use literal class maps or inline `style` (see `Grid`/`Drawer` size maps).
- Status colors: `success`, `warning`, `info` (teal-cyan), `destructive`; ink/white foregrounds are pre-audited.
- Layering: 10 docked · 30 sticky · 40 chrome · 50 overlays · **60 toasts**. Don't exceed the ladder.
- Motion is opt-in (`animate` props) and must include `motion-reduce` safety; `pnpm check:motion` enforces it.
- Motion tokens live in the theme (`--motion-fast|normal|slow|beat|ease|ease-in|ease-out`); use `duration-*`/`ease-*` classes instead of raw values.

## Accessibility

- keyboard operation for every interactive component; visible focus rings
- correct roles/aria (`aria-current`, `aria-expanded`, `aria-activedescendant`, labels)
- jest-axe must pass; reduced-motion respected
- focus restore/trap for overlays

## Docs site specifics

- Metadata per route (server components export `metadata`; client pages get a one-line layout)
- Component pages pair `page.tsx` + `demo.tsx`; keep them in sync with the manifest
- Articles live in `apps/docs/content/articles/*.md` with metadata in `articles.json`; the `/articles` routes, sitemap, footer link, search entries and llms.txt list are generated from that pair. Keep the metadata title identical to the markdown H1 (a unit test enforces it).
- Site config (contact email/address) lives in `apps/docs/lib/site.ts`; contact is handled through GitHub channels, not a form
- Analytics is consent-gated: GA4 (`GA_MEASUREMENT_ID` in `lib/analytics.ts`, overridable per environment with `NEXT_PUBLIC_GA_MEASUREMENT_ID`), or a Plausible-style script via `NEXT_PUBLIC_ANALYTICS_SRC`; the cookieless Cloudflare Web Analytics beacon (`CF_WEB_ANALYTICS_TOKEN`, `NEXT_PUBLIC_CF_WEB_ANALYTICS_TOKEN` override) loads alongside either after consent; never load before consent, and keep all eight privacy locales in sync when processor details change
- Search-engine verification: Bing (`msvalidate.01` meta in `app/layout.tsx` plus `app/BingSiteAuth.xml`); IndexNow key at `public/<key>.txt`, and the docs deploy submits the sitemap to IndexNow (`pnpm submit:indexnow`)

## MCP server

`packages/mcp-server` exposes nine tools: `recommend_components`, `list_components`, `search_components`, `get_component_manifest`, `get_usage_examples`, `validate_usage`, `list_blocks`, `get_page_template`, `validate_page`. Keep tool schemas, `apps/docs/lib/site.ts` (`MCP_TOOLS`) and the MCP reference page consistent; `scripts/check-manifest-versions.ts` and `apps/docs/lib/public-claims.test.ts` enforce parity.

## Package boundaries

`scripts/check-architecture.ts` enforces the workspace layering: `core`, `themes` and `registry` are leaves; `ai` and `templates` may import `core`; `cli` and `mcp-server` may import `registry` (bundled at build time); `newsletter` may import `db`. Every public package must declare its license, repository directory, publishConfig provenance, `exports` map (including `./package.json`), `files: ["dist"]`, and `sideEffects: false` unless it is a CLI/server. Every component directory needs a barrel export re-exported from the package root.

## Releases

Changesets with a linked `core`/`ai`/`themes` group. Add a changeset for any published-package change; CI publishes on version commits with provenance.

Release metadata lives in `/release.json` (`releaseDate`, schema/manifest versions). Bump `releaseDate` there when cutting a release; `pnpm check:counts` and `scripts/check-manifest-versions.ts` fail if `llms.txt`, the registry, the LLM index, the README stats, or `packages/mcp-server/server.json` disagree with the packages. The site release notes in `apps/docs/lib/releases.ts` must match the new version/date (`pnpm check:release`).

## Priority order

1. Correctness and robustness
2. Maintainability and readability
3. Performance
4. Convention


