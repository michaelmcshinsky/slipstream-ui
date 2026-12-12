---
'@slipstream-ui/themes': minor
'@slipstream-ui/core': patch
---

Motion tokens are now a first-class part of the theme contract. `createTheme({ motion })` overrides individual durations, easing curves or the shared cadence, `--motion-beat` joins the emitted variables for coordinated telemetry, and Tailwind maps it to `duration-beat`. Button's loading spinner and MetricCard's skeleton now collapse under `prefers-reduced-motion`, and the new `check:motion` gate fails CI when an animation ships without a reduced-motion guard.
