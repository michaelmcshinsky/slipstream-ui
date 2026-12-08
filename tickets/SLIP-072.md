---
id: SLIP-072
title: "Content hub: featured post, promo card, tag filter, author card, share bar, related posts"
epic: 7
priority: P1
estimate_hours: 18
milestone: "M7 Axial adoption"
labels: ["epic:adoption", "type:feature", "p1"]
depends_on: ["SLIP-070"]
---

**Context.** Blog, changelog, and resource pages repeat the same content-hub
pieces. They need one accessible set that works with any router.

**Scope.**
- `FeaturedPost` (large card, image slot, eyebrow, title, excerpt).
- `PromoCard` (compact CTA with tone variants).
- `TagFilter` (single/multi-select chips, clear-all, counts).
- `AuthorCard` (avatar, name, role, bio, links).
- `ShareBar` (copy link, native share, social links; no tracking).
- `RelatedPosts` (2-4 cards, responsive grid).

**Acceptance criteria**

- [x] TagFilter is keyboard operable and announces selection state.
- [x] ShareBar copies the current URL and confirms success.
- [x] RelatedPosts handles 0, 1, and 4+ items.
- [x] Manifests, tests, axe, docs, registry/LLM output.
- [x] No external tracking scripts.

**Out of scope.** CMS integration.

**Status: Done (2026-12-08).** Six components shipped in `@slipstream-ui/core`:
FeaturedPost, PromoCard, TagFilter, AuthorCard, ShareBar and RelatedPosts —
34 tests incl. jest-axe, manifests, docs pages/demos, nav/search, changeset.
Component count 141 -> 147. PR #304; bundle budgets bumped
(index.mjs 436.7 KB raw / 90.4 KB gzip).
