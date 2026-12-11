---
'@slipstream-ui/core': minor
---

Heading-level hooks and inverse-band tokens reported by the sessionroster consumer:

- `CardTitle` gains `as="h2" | "h3" | "h4"` so a card that is the first heading under a page h1 does not skip a rank.
- `AlertTitle` gains `as="p" | "h2" | "h3" | "h4" | "h5"`; a callout can stop rendering an h5.
- `Section` remaps `--primary-ink` in `tone="inverse"`, so eyebrow and link text inside a dark band keeps AA contrast without consumer overrides.
