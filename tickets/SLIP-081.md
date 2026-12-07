---
id: SLIP-081
title: "SiteHeader and SiteFooter v2: utility bar, mega menu, contact and newsletter"
epic: 7
priority: P0
estimate_hours: 14
milestone: "M7 Axial adoption"
labels: ["epic:adoption", "type:feature", "p0"]
depends_on: ["SLIP-070"]
---

**Context.** `SiteHeader` is a flat bar with no utility row, dropdowns,
announcement or search. `SiteFooter` is fixed to four columns and has no contact,
social or newsletter slots. Axial needs all of these.

**Status: Done (2026-12-07).** Grouped nav, topBar utility strip, mobile drawer
and footer contact/legal shipped earlier; this completes the ticket via PR #281 —
`brandHref` + `announcementOffset` on SiteHeader, and `socialLinks` + `newsletter`
slot + column-aware grid on SiteFooter, plus a marketing header/footer recipe on
`/docs/recipes`.

**Scope.**
- `SiteHeader` v2: utility bar, nested nav groups with descriptions/icons,
  announcement slot, search/actions, mobile grouped drawer and optional user menu.
- `SiteFooter` v2: variable columns, contact block, social links, newsletter slot,
  status/legal links and responsive stacking.
- Backward-compatible props; existing flat `items` keep working.

**Acceptance criteria**
- [x] A flat items array still renders exactly as before.
- [x] Grouped nav opens by keyboard, closes on Escape and outside click, and
      exposes `aria-expanded` / `aria-controls`.
- [x] The utility bar is hidden from the mobile drawer and remains readable.
- [x] Footer supports five or more columns without wrapping incorrectly.
- [x] Announcement bar offset does not overlap sticky headers.
- [x] Tests cover flat, grouped, mobile and footer variants.
- [x] Docs include a full marketing header/footer recipe.

**Technical notes**
- Reuse `Menu`, `Drawer`, `Container`, `Button`, `Input`, `SocialLinks`.
- Do not hardcode a brand link label; add `brandHref` and `brandLabel`.
