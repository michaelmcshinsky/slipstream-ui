# Article / long-form

Readable long-form page: title block, prose body, related content and newsletter capture.

> Recipe ID: `article`
> Goal: Deliver one piece of content clearly and route readers onward.

## Sections

| # | Section | Kind | Required | Notes |
|---|---|---|---|---|
| 1 | `site-header` | block | yes | — |
| 2 | `page-header` | block | yes | Article title is the h1; meta (date/author) goes in description or a meta slot. |
| 3 | `prose` | block | yes | Body owns h2/h3 outline; no skipped levels. |
| 4 | `section-heading` | block | no | Optional h2 labeling the related-reading grid. |
| 5 | `article-card` | block | no | Related-reading cards at the end. |
| 6 | `newsletter` | block | no | Optional subscribe band. |
| 7 | `site-footer` | block | yes | — |

## SEO

- Title: Article title, under 60 chars.
- Description: Article summary, 120-160 chars — this is the meta description.
- Heading outline: h1 → h2 → h3

## Notes

- Prose owns the h2/h3 outline; the page supplies exactly one h1.
- Every content image needs alt text.

Validate a page spec against this recipe with the `validate_page` MCP tool or `slipstream-ui validate <file>`.
