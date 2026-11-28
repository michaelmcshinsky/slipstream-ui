---
id: SLIP-068
title: "Playground locale toggle and RTL/CI audit"
epic: 6
priority: P2
estimate_hours: 8
milestone: "M6 Internationalization"
labels: ["epic:i18n", "type:feature", "p2"]
depends_on: ["SLIP-060"]
---
**Context.** The playground is internal but useful for testing direction and labels.

**Acceptance criteria**
- [x] Playground wraps components in `I18nProvider`.
- [x] Locale/direction toggle persists and updates `documentElement`.
- [x] Add a pseudo-locale (`en-XA`) for layout stress.
- [x] CI runs key-parity and axe checks for `en` and `ar`.
- [x] Add a visual-regression job for the shell and forms.

**Status: Done (2026-11-28).**

Shipped:
- `pseudoMessages` / `PSEUDO_LOCALE` in `@slipstream-ui/i18n`: every string is
  bracketed and vowel-expanded, with the same key tree as `en`.
- `I18nProvider` accepts `pseudo` and exposes it on the context.
- Playground persists the pseudo toggle in `localStorage`, reloads, and renders
  translated copy under `en-XA`.
- Deep key-parity test for the pseudo catalog.
- The starter now runs axe on both the English and Arabic shells; the existing
  i18n suite covers key parity across all locales.
- `tests/visual` gained a `forms` fixture (FormLayout grid with Input, Select,
  DatePicker, 12h TimePicker, Textarea, CheckboxGroup, RadioGroup and Switch)
  plus `dir`/`lang` params on every fixture, and `forms.visual.spec.ts` with
  light, dark and `dir=rtl` baselines. The RTL test asserts the first grid
  cell lands on the right, so direction regressions fail loudly.

All acceptance criteria are now met.
