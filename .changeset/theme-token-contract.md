---
'@slipstream-ui/themes': patch
---

`createTheme()` now emits `--primary-hover` (darker on light surfaces, lighter on dark), so the `hover:bg-primary-hover` utility the Tailwind preset already mapped resolves instead of compiling to invalid CSS; the mapping also falls back to `--primary` for hand-built themes. The hand-written token sheets in the docs, app, playground and chat starter were missing `--primary-ink`, `--success-ink` and the whole inverse ramp, which made text like `text-primary-ink` inherit its parent color; they are now complete in both light and dark blocks. A new `pnpm check:theme` gate (part of `validate:manifests`) fails CI when a Tailwind variable has no fallback and no emitted token, or when any token sheet drifts from the theme.
