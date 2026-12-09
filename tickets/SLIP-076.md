---
id: SLIP-076
title: "App shell II: topbar, user menu, notifications, saved search and inbox"
epic: 7
priority: P1
estimate_hours: 26
milestone: "M7 Axial adoption"
labels: ["epic:adoption", "type:feature", "p1"]
depends_on: ["SLIP-075"]
---

**Context.** `AppShell` has a sidebar and a single header slot. Axial-style
dashboards need a topbar with search, saved searches, notifications, an inbox,
and a user menu.

**Scope.**
- `Topbar` (breadcrumbs, search, actions, user menu).
- `UserMenu` (profile, settings, sign out; keyboard + focus).
- `NotificationMenu` (unread count, list, mark read).
- `SavedSearchMenu` (list, apply, delete).
- `InboxMenu` (compact list, empty state).
- AppShell integration without breaking the existing `header` slot.

**Acceptance criteria**

- [x] Existing `AppShell` consumers are unchanged by default.
- [x] Menus trap/restore focus and close on Escape/outside click.
- [x] Unread counts are announced, not color-only.
- [x] Works at 390 and 1280; mobile uses a drawer or sheet.
- [x] Manifests, tests, axe, docs, registry/LLM output.

**Out of scope.** Notification transport or persistence.

**Status: Done (2026-12-08).** Five components shipped in `@slipstream-ui/core`:
Topbar (leading/breadcrumbs/search/actions/user, search wraps below `sm`),
UserMenu (avatar/initials, router-aware actions, sign out), NotificationMenu
and InboxMenu (unread count in the trigger name plus an "Unread" screen-reader
prefix, mark-all-read, full-inbox link) and SavedSearchMenu (apply and delete on
separate hit areas). 28 new tests incl. jest-axe; manifests, docs pages/demos,
nav/search, changeset. Component count 147 -> 152. PR #307.

Shared primitives were hardened in the same pass: `Menu` and `Popover` now
restore/deliver focus correctly on Escape and clicking an open trigger toggles
the panel closed instead of reopening it; header-only menus are dismissible.
The dark audit also exposed a pre-existing 2.94:1 contrast on out-of-month
`MonthSchedule` labels, fixed by raising the dim opacity to 70%.

Verified: typecheck 18/18, lint 11/11, tests 18/18 tasks (core 1131), build
13/13 (docs built with a raised heap on this machine), 176-route smoke, 76 axe
page runs (0 violations), 190-route dark audit (0 violations), 17 E2E including
a 390/1280 no-overflow check for Topbar.
