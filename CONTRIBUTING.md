# Contributing

Thanks for your interest in contributing.

## Ground rules

- Open an issue before large changes to discuss direction.
- Keep pull requests focused: one concern per PR.
- Follow the existing code style (lint must pass locally).
- Add or update tests for behavior changes.
- Update docs **and manifests** when a public API changes.

## Development

```bash
pnpm install
pnpm typecheck && pnpm lint && pnpm test && pnpm build
pnpm validate:manifests
```

CI runs the same gate (typecheck for packages and root scripts, lint, test, build, architecture and manifest validation, registry/LLM generation). Green CI is required before review.

## Adding or changing a component

1. Source in `packages/<pkg>/src/components/<dir>/` (`type` over `interface`, no `any`, `'use client'` only with hooks).
2. Barrel export in the directory `index.ts`; re-export from the package `src/index.ts`.
3. `COMPONENT_MANIFEST` in `src/manifests/<id>.manifest.json` documenting every non-inherited prop, plus examples, anti-patterns, accessibility and composition rules.
4. Tests: behavior + keyboard where relevant + a `jest-axe` assertion.
5. Docs: `apps/docs/app/docs/components/<slug>/page.tsx` (metadata) and `demo.tsx` (interactive), then add entries to `lib/nav.ts` and `lib/search-index.ts`.
6. Regenerate: `pnpm generate:registry && pnpm generate:llm-docs`.
7. Verify: `pnpm validate:manifests`.

## Docs component pages

Component documentation uses a two-file split in `apps/docs/app/docs/components/<slug>/`:

- `page.tsx` — server component: exports `metadata` (title/description) and renders the demo.
- `demo.tsx` — the interactive content (mark `'use client'` at the top when it needs hooks).

Keep the wrapper's title/description in sync with the component's `COMPONENT_MANIFEST`. When the manifest id differs from the route id, pass `manifestId` to `ComponentPage` so registry/CLI/llm links stay correct.

## Storybook catalog

The public catalog is generated from the manifests, so a new manifest gets a story without a hand-written file:

```bash
pnpm generate:stories                      # writes apps/docs/storybook/generated
pnpm --filter slipstream-ui-docs storybook # dev server on :6006
pnpm --filter slipstream-ui-docs build:storybook
pnpm audit:stories                         # axe over every story -> reports/storybook-a11y.md
pnpm test:storybook                        # visual snapshots (light, dark, inverse)
```

Overlays and forms additionally get `Rtl` and `ReducedMotion` stories; use the Surface/Direction/Motion toolbar in the manager to review the same story on every combination. The docs build copies the static output into `apps/docs/public/storybook`, so the catalog ships at `/storybook` and each component page links to its story.

Snapshots are per platform. Windows baselines are produced by `pnpm test:storybook:update`; Linux baselines (the ones CI compares against) are produced in the pinned Playwright image so fonts and rendering match the runner. CI runs the Linux comparison inside that same image.

```bash
# POSIX (CI, macOS with Docker): mount at an identical path.
<<<<<<< HEAD
docker run --rm -v "$PWD:$PWD" -w "$PWD" mcr.microsoft.com/playwright:v1.66.0-noble \
=======
docker run --rm -v "$PWD:$PWD" -w "$PWD" mcr.microsoft.com/playwright:v1.65.2-noble \
>>>>>>> feat/storybook-catalog
  node node_modules/@playwright/test/cli.js test --config playwright.storybook.config.ts --update-snapshots

# Docker Desktop on Windows: pnpm symlinks are absolute host paths, so alias the
# mounted copy inside the container first (adjust the drive/path).
<<<<<<< HEAD
docker run --rm -v "$PWD:/work" -w /work mcr.microsoft.com/playwright:v1.66.0-noble \
=======
docker run --rm -v "$PWD:/work" -w /work mcr.microsoft.com/playwright:v1.65.2-noble \
>>>>>>> feat/storybook-catalog
  bash -lc "mkdir -p /mnt/host/d/Projects && ln -sfn /work /mnt/host/d/Projects/slipstream-ui && node node_modules/@playwright/test/cli.js test --config playwright.storybook.config.ts --update-snapshots"
```

### Browser support matrix

`pnpm generate:browsers` writes the exact engine versions from Playwright's manifest into `apps/docs/lib/browser-support.generated.ts`. Run it after a Playwright bump, then `pnpm test:browsers` against a built docs server (:3114). The matrix page and its test fail when the committed versions drift from the installed Playwright build.

## Accessibility

Every interactive component must be keyboard operable, expose correct roles/aria, show a focus ring, respect `prefers-reduced-motion`, and pass jest-axe. Accessibility regressions are treated as bugs.

## Styling

Use semantic tokens (`bg-card`, `text-muted-foreground`, `border-border`…), literal Tailwind class maps for dynamic values (class names in template strings are purged), and stay inside the documented z-index ladder.

## Releases

Use Changesets. Any change to a published package (`core`, `ai`, `themes`, `i18n`, `templates`, `cli`, `registry`, `mcp-server`) needs a changeset:

```bash
pnpm changeset
```

- **minor** - new components, new props, new tokens
- **patch** - fixes, docs, internal changes

Release gates and packaging steps live in [docs/release-checklist.md](docs/release-checklist.md). Privacy/access requests (export, deletion, correction) are handled per [docs/privacy-requests.md](docs/privacy-requests.md).

## Commits

Use clear, descriptive commit messages. Reference issue numbers when applicable.
