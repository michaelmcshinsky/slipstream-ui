# Slipstream UI — Repository Structure

pnpm workspace + Turborepo monorepo. The manifests in `packages/*/src/manifests` are the contract layer; docs, registry payloads, LLM markdown and the MCP server are generated from or validated against them.

```
slipstream-ui/
├─ packages/
│  ├─ core/          @slipstream-ui/core — 135 core components + manifests, stylesheets, utils
│  ├─ ai/            @slipstream-ui/ai — 17 AI components + manifests, CodeBlock, Markdown
│  ├─ themes/        @slipstream-ui/themes — createTheme(), presets, CSS-variable contract
│  ├─ i18n/          @slipstream-ui/i18n — locale provider, 8 message catalogs, formatters, RTL
│  ├─ registry/      @slipstream-ui/registry — manifest registry, blocks, page recipes, validatePage
│  ├─ templates/     @slipstream-ui/templates — typed page templates, route builders, CMS adapters
│  ├─ cli/           @slipstream-ui/cli — init, add, list, diff, blocks, recipes, validate
│  ├─ mcp-server/    @slipstream-ui/mcp-server — 9 MCP tools over stdio
│  ├─ db/            private — Prisma helpers used by apps/app
│  └─ newsletter/    private — newsletter domain helpers used by apps/app
├─ apps/
│  ├─ docs/          Next.js 16 App Router docs + marketing site
│  ├─ app/           reference dashboard (auth, billing, admin)
│  ├─ playground/    Vite component sandbox
│  └─ starters/      starter apps (ai-chat)
├─ tooling/          shared Tailwind preset, ESLint, TypeScript, Vitest configs
├─ scripts/          manifest/doc generators, validation gates, verification scripts, publish wrapper
├─ tests/            Playwright e2e, visual, Storybook, browser-support suites
├─ benchmarks/       100-case validator benchmark harness + committed cases
├─ docs/             engineering notes, release checklist, standards, audit history
├─ .changeset/       pending release notes
└─ .github/workflows/  ci.yml + release.yml (Changesets with npm provenance)
```

## Package layering

`pnpm check:architecture` enforces these boundaries:

| Package | May depend on | Notes |
|---|---|---|
| `core`, `themes`, `registry` | — | leaf packages; no internal dependencies |
| `ai`, `templates` | `core` | every internal import must be declared in `package.json` |
| `cli`, `mcp-server` | `registry` | registry is bundled at build time (`noExternal`) |
| `newsletter` | `db` | private app support |

Public packages must declare license, repository directory, `publishConfig` provenance, `exports` (including `./package.json`), `files: ["dist"]`, and `sideEffects: false` unless they are CLI/server binaries. Runtime libraries emit ESM + CJS + declarations; CLI and MCP server emit self-contained CJS bins.

## Component pipeline

```
source + barrel + manifest + colocated tests (behavior, keyboard, jest-axe)
        │
        ├─ pnpm validate:manifests      schema, TS↔manifest drift, versions, counts,
        │                               architecture, tokens, motion, theme, release, docs links
        ├─ pnpm generate:registry       apps/docs/public/registry/*.json
        ├─ pnpm generate:llm-docs       apps/docs/public/llm/*.md, llms.txt, README stats
        └─ MCP server                   queries the installed manifests at runtime
```

Component directories live under `packages/<pkg>/src/components/<dir>/` with an `index.ts` barrel re-exported from the package `src/index.ts`. Each manifest has a matching `packages/<pkg>/src/manifests/<id>.manifest.json`; tests and docs pages are enforced by `scripts/check-component-coverage.ts` and `scripts/check-docs-manifest-links.ts`.

## Generated artifacts (committed, CI verifies no drift)

- `apps/docs/public/registry/*` and `apps/docs/public/llm/*`, `llms.txt`, `llms-full.txt`
- `apps/docs/lib/component-count.ts`, `runtime-compatibility.generated.ts`, `browser-support.generated.ts`
- `apps/docs/lib/article-content.generated.ts`, `a11y-scorecard.generated.ts`, `registry-manifests.generated.ts`
- `README.md` generated stats block and release metadata (`release.json`)

## Tech stack

React 18/19, TypeScript 5 (strict), Tailwind CSS 3.4 (tailwindcss-animate, typography in docs), tsup (ESM + CJS + d.ts), Vitest + Testing Library + jest-axe, Next.js 16 (docs/app), Vite 8 (playground), pnpm 8.15, Turborepo, Changesets with npm provenance.
