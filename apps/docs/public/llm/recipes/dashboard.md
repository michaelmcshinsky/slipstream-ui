# Dashboard

Authenticated app home inside an app shell: page header with actions, KPI row, primary data table and supporting panels.

> Recipe ID: `dashboard`
> Goal: Give a returning user an at-a-glance operational overview.

## Sections

| # | Section | Kind | Required | Notes |
|---|---|---|---|---|
| 1 | `app-shell` | block | yes | Wraps the whole page; sidebar + header live inside it. |
| 2 | `page-header` | block | yes | Owns the single h1 and page-level actions. |
| 3 | `metric-card` | component | yes | Repeat 3-4x in a grid row. |
| 4 | `filter-bar` | component | no | When the table below is filterable. |
| 5 | `data-table` | component | yes | — |

## SEO

- Title: App pages still need a title ("Dashboard — AppName"); description can be short.
- Description: One line describing the workspace.
- Heading outline: h1 → h2

## Notes

- No marketing chrome (site-header/site-footer/newsletter) inside app pages.
- The app-shell provides landmarks; do not add a second nav landmark.

Validate a page spec against this recipe with the `validate_page` MCP tool or `slipstream-ui validate <file>`.
