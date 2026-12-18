---
'@slipstream-ui/i18n': minor
---

Complete every shipped catalog: the 38 `components.*` label keys are now translated in Arabic, Spanish, Korean, Japanese, Russian and Chinese, and the French catalog translates all 266 message keys instead of falling back to English outside the component labels. A coverage test fails when a locale misses a key, leaves an English string in place outside the proper-noun allowlist, or drops an interpolation placeholder.
