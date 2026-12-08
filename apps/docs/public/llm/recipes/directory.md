# Directory / listing

Searchable index of items (companies, events, resources): header, filterable results grid or table, pagination and footer.

> Recipe ID: `directory`
> Goal: Help visitors find and compare a specific item quickly.

## Sections

| # | Section | Kind | Required | Notes |
|---|---|---|---|---|
| 1 | `site-header` | block | yes | — |
| 2 | `page-header` | block | yes | h1 names the directory; description sets expectations. |
| 3 | `filter-bar` | component | no | Search + facet filters bound to URL params. |
| 4 | `section-heading` | block | no | Optional h2 labeling the results region. |
| 5 | `article-card` | block | no | Repeat per result in a grid, or use data-table for dense data. |
| 6 | `pagination` | component | no | When results exceed one page. |
| 7 | `empty-state` | component | no | Required zero-result state with a reset action. |
| 8 | `site-footer` | block | yes | — |

## SEO

- Title: Directory name + location/niche if relevant.
- Description: What is listed and how to filter it.
- Heading outline: h1 → h2 → h3

## Notes

- Result cards render at h3 under the page h1 — keep that level.
- Filters must work without JavaScript (GET form) or degrade gracefully.

Validate a page spec against this recipe with the `validate_page` MCP tool or `slipstream-ui validate <file>`.
