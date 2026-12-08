# App shell

Application frame with sectioned sidebar, sticky header and scrolling main; the sidebar becomes a drawer on small screens. Wraps entire authenticated/app pages.

> Block ID: `app-shell`
> Renders: `app-shell` as `<AppShell>`
> Category: app
> Heading level: none (no page-level heading)

## Slots

| Slot | Kind | Required | Description |
|---|---|---|---|
| sidebar | component | yes | Sidebar content (nav sections). |
| header | component | yes | Header content. |
| sections | list | yes | Sidebar nav sections. |
| footer | component | no | Optional sidebar footer. |
| children | richtext | yes | Page content rendered in the scrolling main region. |


## Responsive

Sidebar collapses to a left drawer below the mobile breakpoint.

## Accessibility

- **Landmarks**: Provides complementary navigation and main landmarks.
- **Keyboard**: Drawer is keyboard operable with focus management.

## Example

```tsx
<AppShell sidebar={<Sidebar />} header={<TopBar />} sections={sections}>...</AppShell>
```
