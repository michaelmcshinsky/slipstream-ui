---
id: SLIP-083
title: "Page templates and CMS mappings for marketing, directory and dashboard pages"
epic: 7
priority: P1
estimate_hours: 24
milestone: "M7 Axial adoption"
labels: ["epic:adoption", "type:feature", "p1"]
depends_on: ["SLIP-070", "SLIP-073", "SLIP-075", "SLIP-081"]
---

**Context.** Axial runs WordPress with Elementor. A React component library is
not adoptable by a marketing team without page templates and a block-to-CMS
mapping.

**Scope.**
- Templates: landing, industry hub, owner resource hub, article, directory,
  profile, trends dashboard, lead form, calculator, pricing and careers.
- Typed block content schemas for each template.
- Adapters/examples for Sanity, Contentful, Storyblok, Payload and WordPress REST.
- Preview data and copy-paste page source in `/docs/templates`.
- Headless WordPress starter notes.

**Acceptance criteria**
- [x] Each template renders from a typed content object with no hardcoded copy.
- [x] Template examples pass typecheck, build and axe.
- [x] CMS examples show the same content shape across at least two providers.
- [x] Programmatic pages accept a list of entities and generate routes.
- [x] Templates document which blocks are optional and which are required.
- [x] No CMS SDK becomes a core dependency.

**Technical notes**
- Prefer a small shared `PageContent` type over five provider-specific schemas.
- Keep adapters in examples unless a provider is selected for a pilot.

**Status: Done (2026-12-09).** Shipped as the new `@slipstream-ui/templates`
package.

- Eleven renderers (`LandingTemplate` ... `CareersTemplate`) over one typed
  `PageContent` object with 17 section kinds, plus `TemplateSections` for
  embedding content without the page shell.
- `TEMPLATE_REQUIREMENTS` records required/optional sections per template and
  `validateTemplateContent` returns `{ valid, missing, unsupported }`.
- `buildMetadata` returns a router-agnostic title/description/canonical/OG/Twitter
  block; `buildEntityRoutes` and `buildCollectionRoutes` turn entity lists into
  route tables.
- Plain-function CMS adapters for WordPress REST (ACF + Yoast), Sanity,
  Contentful, Storyblok and Payload; no CMS SDK dependency. WordPress plain
  posts fall back to an article body.
- Docs: `/docs/templates/pages` gallery plus 11 programmatic detail routes with
  a live preview, required/optional contract, copy-paste render/metadata code
  and sample JSON; headless WordPress notes and CMS snippets.
- 37 package tests: 11 template render + jest-axe runs, 11 contract checks,
  7 CMS adapter tests, 4 route tests and 4 metadata/validation checks. Docs axe
  100 page runs clean; E2E 18 including the gallery route.

Verified: typecheck 20/20, lint 12/12, tests 20/20 tasks, build 14/14,
`validate:manifests`, `check:components`, `check:llm`, size audit, 176-route
smoke, 100 axe page runs, 18 E2E. Component count unchanged at 152 (this package
ships page templates, not registered components). PR #309.
