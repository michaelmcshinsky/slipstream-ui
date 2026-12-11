---
'@slipstream-ui/core': minor
---

Third batch of consumer-reported gaps, mostly from dashboard and directory apps:

- `AppShell` exposes `mainId`, `mainClassName` and `mainProps` so a skip link can target the main landmark; `SidebarItem.match="exact"` stops a section root staying active on every child route.
- `CoverImage` gains `fallbackSrc` (a second-chance URL before the seeded gradient) and `fit="contain"` for transparent art.
- `MediaCard` chips accept ReactNode labels (icons, scores), and `StatBand` items accept a semantic `tone`.
- `SiteHeader` nav items accept an `icon`; `NotificationMenu` gains `onOpenChange`, `linkComponent` and `linkHrefProp`; `UserMenu` gains a `secondary` line for plan or role.
- `Accordion` gains `headingLevel` so triggers sit inside a real heading, and `AccordionContent` gains `contentClassName`.
- `CTASection` gains `container`, `containerClassName`, a `children` small-print slot and a ReactNode description.
- `EmptyState` gains `titleClassName` and `descriptionClassName`.
- `TagFilter` options accept a per-option `ariaLabel`.
- `MenuContent` gains `align="start"` and `side="top"`.
- `Link` merges `rel` tokens instead of replacing them and accepts `externalMarker`/`externalLabel`.
- `ProcessSteps` steps accept a `media` illustration.
- `BarChart`, `LineChart` and `AreaChart` gain `label` (accessible name without a visible caption) and `xFormatter` (axis ticks only).
