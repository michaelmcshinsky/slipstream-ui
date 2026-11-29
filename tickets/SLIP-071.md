---
id: SLIP-071
title: "Marketing blocks III: video testimonial, team grid, pricing table, audio embed"
epic: 7
priority: P1
estimate_hours: 16
milestone: "M7 Axial adoption"
labels: ["epic:adoption", "type:feature", "p1"]
depends_on: ["SLIP-070"]
---

**Status: Done (2026-11-29).** Shipped via PR #249 — VideoTestimonial,
AudioEmbed, TeamGrid and PricingTable with manifests, tests (incl.
jest-axe), docs pages + demos, nav/search entries and registry/LLM
output. Component count 125 -> 129.

**Context.** The second marketing block set covers richer media and
conversion surfaces that the Axial references use.

**Scope.**
- `VideoTestimonial` (poster, play control, caption, transcript slot).
- `TeamGrid` (person cards, role, social links, optional bio).
- `PricingTable` (tiers, features, highlight, monthly/annual toggle).
- `AudioEmbed` (native audio, title, transcript link, no autoplay).

**Acceptance criteria**

- [x] Video and audio have captions/transcripts and keyboard controls.
- [x] Pricing is responsive and readable at 320px.
- [x] No autoplay; reduced-motion respected.
- [x] Manifests, tests, axe, docs, registry/LLM output.
- [x] Theme tokens only; no hardcoded palette.

**Out of scope.** Hosting or uploading media.
