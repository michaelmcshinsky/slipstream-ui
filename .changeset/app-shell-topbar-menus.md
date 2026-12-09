---
'@slipstream-ui/core': minor
---

Add the application shell topbar and menu set: `Topbar`, `UserMenu`, `NotificationMenu`, `SavedSearchMenu` and `InboxMenu`. Topbar composes the five regions of product chrome and wraps search to its own row below `sm`; the menus build on `Menu`/`Popover` for arrow-key, Escape and focus-restore behaviour, announce unread counts as text, and keep apply and delete on separate hit areas. `Menu` now restores focus to its trigger on Escape and keeps header-only menus dismissible. Component count 147 → 152.
