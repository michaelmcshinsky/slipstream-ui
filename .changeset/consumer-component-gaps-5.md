---
'@slipstream-ui/core': minor
---

Consumer follow-ups from alora and the vendored-source profile site:

- `EmptyState.description` accepts `ReactNode`, so empty states can keep an inline link instead of moving it into an action button.
- `SegmentedControl` gains `allowDeselect` for optional single-select scales and yes/no rows; clicking the active segment emits `''`.
- `SiteHeader` closes its mobile Drawer when the viewport crosses the desktop breakpoint, so a tablet rotation cannot leave a modal open behind a hidden trigger.
- `List`/`ListItem` set `aria-pressed` on pressable rows and `aria-current` on static rows when `selected` is true.
- `TableOfContents` gains `stickyOffset`; `useScrollSpy` accepts `offset` for sticky-header geometry.
