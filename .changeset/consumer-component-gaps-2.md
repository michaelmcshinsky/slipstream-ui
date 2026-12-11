---
'@slipstream-ui/core': minor
---

Close a second batch of consumer-reported gaps:

- `MediaCard` gains `leading` for a date/avatar column in row layout and `linkProps` so a promoted card can carry `rel="sponsored"` or a tracking attribute on its link.
- `FilterChips` accepts `value: null` for a label-only chip (search term, city, boolean toggle) instead of rendering "Label: Any".
- `FilterPanel` gains `applyType="submit"` and `applyForm`, so the panel works inside a plain GET form with no-JS submission.
- `SiteHeader` gains `linkClassName` (string or `(item, active) => string`) for brand pill/underline active treatments.
- `LinkTabs` items accept `className` for per-tab brand styling.
- `FormField` merges its hint/error id with an existing `aria-describedby` on the control instead of overwriting it.
- `Hero` gains a `footnote` slot under the action row.
- `CheckboxGroup` re-seeds an uncontrolled selection when its owning form is reset.
- `MonthSchedule` gains `getDates` for multi-day events and makes `getDate` optional.
