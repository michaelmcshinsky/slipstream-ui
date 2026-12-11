---
'@slipstream-ui/core': minor
---

Close five consumer-reported component gaps so list, article and status surfaces stop being reimplemented:

- `MediaCard` gains `cardHref` (stretched-link card), `coverSlot` (custom cover content) and `overlay` (floating controls over the cover), so event cards can keep a whole-card link while hosting favourite/compare buttons.
- `SavedSearchMenu` gains `renderItemAction` for a per-row control and `footer` for a panel-level action such as "Save current search".
- `ShareBar` gains `onCopyError` and `copyErrorLabel` so a rejected clipboard write is visible instead of silent, and `size="sm"` for dense headers.
- `Alert` gains an `actions` row and `onDismiss`/`dismissLabel` instead of consumers stitching buttons into the body.
- `FilterBar` gains `label`, `toolbar` (full-width row above the controls) and `variant="plain"` for a card shell owned by the page.
