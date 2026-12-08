# Content hub

Index of articles/resources: header, featured or recent content grid, topic navigation and newsletter capture.

> Recipe ID: `content-hub`
> Goal: Surface the best content and convert readers into subscribers.

## Sections

| # | Section | Kind | Required | Notes |
|---|---|---|---|---|
| 1 | `site-header` | block | yes | — |
| 2 | `page-header` | block | yes | — |
| 3 | `section-heading` | block | no | Optional h2 above the latest grid. |
| 4 | `article-card` | block | yes | Grid of latest/featured pieces; repeat per article. |
| 5 | `link-tabs` | component | no | Optional topic filter as real links. |
| 6 | `newsletter` | block | no | Capture band before the footer. |
| 7 | `site-footer` | block | yes | — |

## SEO

- Title: Hub name ("Blog", "Resources", "Guides").
- Description: What the hub covers and update cadence.
- Heading outline: h1 → h2 → h3

## Notes

- Card titles summarize destinations; metadata shows date/reading time.

Validate a page spec against this recipe with the `validate_page` MCP tool or `slipstream-ui validate <file>`.
