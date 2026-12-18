# @slipstream-ui/i18n

<<<<<<< HEAD
<<<<<<< HEAD
<<<<<<< HEAD
=======
## 0.7.2

### Patch Changes

- [#361](https://github.com/michaelmcshinsky/slipstream-ui/pull/361) [`52bb30d`](https://github.com/michaelmcshinsky/slipstream-ui/commit/52bb30ddcad6d79ecfcd2342c0ddc9b2b1d396c4) Thanks [@michaelmcshinsky](https://github.com/michaelmcshinsky)! - Add the localized "Validation rules" heading and static-literal scope description used by component docs pages to render manifest `validationRules`.

>>>>>>> f77620c9fc7eed1e3e357b3673d07db5953bb0c8
## 0.7.1

### Patch Changes

- 94ad985: Standardize published package manifests: explicit export maps including `./package.json`, `sideEffects: false` for runtime libraries, Node engine metadata for the CLI and MCP server, and verified export targets.

=======
>>>>>>> release-i18n-0.7.0
## 0.7.0

### Minor Changes

- [#317](https://github.com/michaelmcshinsky/slipstream-ui/pull/317) [`31f692d`](https://github.com/michaelmcshinsky/slipstream-ui/commit/31f692ddfbeaedbe650d54f1d679d1d8b7fd23a5) Thanks [@michaelmcshinsky](https://github.com/michaelmcshinsky)! - Complete every shipped catalog: the 38 `components.*` label keys are now translated in Arabic, Spanish, Korean, Japanese, Russian and Chinese, and the French catalog translates all 266 message keys instead of falling back to English outside the component labels. A coverage test fails when a locale misses a key, leaves an English string in place outside the proper-noun allowlist, or drops an interpolation placeholder.

- [#319](https://github.com/michaelmcshinsky/slipstream-ui/pull/319) [`a0f05da`](https://github.com/michaelmcshinsky/slipstream-ui/commit/a0f05da753c2f6593a283f11d9680df95b83573e) Thanks [@michaelmcshinsky](https://github.com/michaelmcshinsky)! - Add French to `UI_LOCALES` and ship the complete French marketing, about, contact, accessibility, privacy and terms copy for the docs site. All eight switcher locales now have a full message catalog and a full marketing catalog; documentation bodies still fall back to English behind the translation notice.

<<<<<<< HEAD
=======
>>>>>>> release-0.20.0
=======
>>>>>>> release-i18n-0.7.0
## 0.6.0

### Minor Changes

- [#311](https://github.com/michaelmcshinsky/slipstream-ui/pull/311) [`7fa1c18`](https://github.com/michaelmcshinsky/slipstream-ui/commit/7fa1c185468229961b70c19cf204b192d7c95d77) Thanks [@michaelmcshinsky](https://github.com/michaelmcshinsky)! - Localize the marketing, filter, marketplace and form surfaces. Core adds label overrides for the remaining hardcoded strings (`AnnouncementBar` region/dismiss labels and `PricingTable` monthly/annual/popular labels) and switches the new surfaces from physical to logical spacing/alignment utilities for RTL. I18n adds a French catalog with a `components.*` namespace, `formatCurrency`/`formatPercent`, English fallback with a development warning, and locale resolution for `fr`.

## 0.5.0

### Minor Changes

- [#121](https://github.com/michaelmcshinsky/slipstream-ui/pull/121) [`f1d340c`](https://github.com/michaelmcshinsky/slipstream-ui/commit/f1d340c960e93c452a59dbe63a53ca35102c4fae) Thanks [@michaelmcshinsky](https://github.com/michaelmcshinsky)! - feat(i18n): localize the marketing lab, chat demo and docs shell
  
  `Stepper` accepts `labels` (`completed`, `current`, `upcoming`) so the
  screen-reader state suffix is no longer English-only. `DataTable` accepts
  `selectedLabel` (`{count} selected` by default) for the selection summary
  above the table. `Conversation` accepts `userLabel`, `assistantLabel` and
  `labels` (`transcript`, `responseComplete`, `loadEarlier`, `loadingEarlier`,
  `latest`, `download`) and forwards the role labels to each `Message`.
  
  The docs shell gained a `site.translation` message group used by the
  "this page is English only for now" notice, and `LocaleSwitcher` now uses
  logical padding and inset so the caret stays on the trailing side in RTL.

## 0.4.0

### Minor Changes

- [#101](https://github.com/michaelmcshinsky/slipstream-ui/pull/101) [`8a5b115`](https://github.com/michaelmcshinsky/slipstream-ui/commit/8a5b11558942b43708241d7a5a81282586fff1a9) Thanks [@michaelmcshinsky](https://github.com/michaelmcshinsky)! - Neutral graphite dark palette and localized docs navigation.
  
  - `createTheme` dark mode replaces the navy-tinted surface ladder with a
    neutral graphite ladder (`background < card < popover`) and matching
    near-black ink on solid semantic fills. Light mode tokens are unchanged.
  - The `init` command writes the same graphite dark values, so generated
    projects match the shipped theme.
  - `@slipstream-ui/i18n` adds `nav` and marketing message namespaces across
    `ar`, `en`, `es`, `ja`, `ko`, `ru` and `zh`, and the locale switcher now
    reads the active locale label from the message catalog.

## 0.3.1

### Patch Changes

- [`6945e41`](https://github.com/michaelmcshinsky/slipstream-ui/commit/6945e4131dedc792a6e2cf512a9f4cdc1d0d3658) Thanks [@michaelmcshinsky](https://github.com/michaelmcshinsky)! - Localize the remaining P1 component labels with optional props and English
  defaults: Autocomplete clear/suggestions, Breadcrumb landmark, DatePicker and
  TimePicker clear, FileUpload selected/remove/uploading, Search list label,
  CommandPalette dialog/list/empty, Toaster dismiss, Skeleton opt-in status
  label, and AppShell mobile-navigation labels. Message and Reasoning now accept
  `formatTime` or a BCP-47 `locale` for timestamps, and the AI Chat Starter
  passes the active locale. The i18n package gains an `en-XA` pseudo-locale
  catalog and providers accept `pseudo`, with a persisted playground toggle.

## 0.3.0

### Minor Changes

- [`61dd8ce`](https://github.com/michaelmcshinsky/slipstream-ui/commit/61dd8ce257b6c405908a033947c394e352c9a452) Thanks [@michaelmcshinsky](https://github.com/michaelmcshinsky)! - Add Korean, Japanese, Russian and Simplified Chinese catalogs, extend the
  locale switcher to seven languages, and localize the changelog page content.

## 0.2.0

### Minor Changes

- [#66](https://github.com/michaelmcshinsky/slipstream-ui/pull/66) [`09d41c1`](https://github.com/michaelmcshinsky/slipstream-ui/commit/09d41c16a4fc6b1c08abae9bb74267efd34a6876) Thanks [@michaelmcshinsky](https://github.com/michaelmcshinsky)! - Add the typed i18n runtime with English, Arabic and Spanish catalogs, RTL
  direction helpers, Intl formatters and a client-only React entry. Localize the
  AI Chat Starter and add label overrides to `Reasoning` and `ToolCall`.
