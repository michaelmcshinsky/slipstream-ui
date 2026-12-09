# @slipstream-ui/templates

Typed, content-driven page templates for [Slipstream UI](https://slipstreamui.com). Render a
landing page, directory, article, profile, pricing page or dashboard from one `PageContent` object
instead of assembling blocks by hand.

```tsx
import { LandingTemplate } from '@slipstream-ui/templates';
import { buildMetadata } from '@slipstream-ui/templates/content';

export const metadata = buildMetadata(page);

export default function Page() {
  return <LandingTemplate content={page} />;
}
```

## Entries

- `@slipstream-ui/templates` - React renderers: `LandingTemplate`, `IndustryHubTemplate`,
  `ResourceHubTemplate`, `ArticleTemplate`, `DirectoryTemplate`, `ProfileTemplate`,
  `TrendsTemplate`, `LeadFormTemplate`, `CalculatorTemplate`, `PricingTemplate`,
  `CareersTemplate`, plus `TemplateSections` for embedding sections without the page shell.
- `@slipstream-ui/templates/content` - server-safe content helpers: types, sample content,
  `TEMPLATE_REQUIREMENTS`, `validateTemplateContent`, `buildMetadata`, `buildEntityRoutes`,
  `buildCollectionRoutes` and CMS adapters.

## Templates

| Template | Required sections | Common optional sections |
|---|---|---|
| `landing` | `hero`, `cta` | features, stats, testimonial, pricing, newsletter, faq |
| `industry-hub` | `page-header`, `features` | stats, testimonial, cards, cta, contact |
| `resource-hub` | `page-header`, `cards` | features, newsletter, cta, stats |
| `article` | `page-header`, `prose` | testimonial, cards, newsletter, cta |
| `directory` | `page-header`, `cards` | stats, cta, newsletter, contact |
| `profile` | `page-header`, `prose` | stats, cards, contact, cta |
| `trends` | `dashboard` | page-header |
| `lead-form` | `hero`, `form` | features, testimonial, contact, faq |
| `calculator` | `page-header`, `calculator` | prose, faq, cta, contact |
| `pricing` | `hero`, `pricing`, `cta` | faq, testimonial, stats, contact |
| `careers` | `page-header`, `cards` | features, testimonial, stats, cta, contact |

`validateTemplateContent(page)` returns `{ valid, missing, unsupported }`; run it in a CMS webhook
or editorial preview before publishing.

## CMS adapters

The `content` entry normalizes provider JSON into the same shape:

```ts
import { fromSanity, fromWordPress } from '@slipstream-ui/templates/content';
```

- **WordPress REST** - ACF flexible content plus Yoast/Rank Math SEO fields; plain posts fall back
  to an article body.
- **Sanity** - page documents with a structured `sections` array; Portable Text `body` maps to prose.
- **Contentful** - entries whose sections are wrapped in `fields`.
- **Storyblok** - `page` stories with a `body` block array.
- **Payload** - documents with a `layout` block array.

Adapters are plain functions. No CMS SDK is a dependency of this package or of `core`.

## Programmatic routes

```ts
import { buildCollectionRoutes } from '@slipstream-ui/templates/content';

const { index, items } = buildCollectionRoutes(consultants, {
  indexPath: '/directory',
  indexContent: () => directoryIndex,
  itemPath: (consultant) => `/directory/${consultant.slug}`,
  itemContent: (consultant) => profileFor(consultant),
});
```

`items` is ready for Next `generateStaticParams`, a React Router route table or a sitemap.
