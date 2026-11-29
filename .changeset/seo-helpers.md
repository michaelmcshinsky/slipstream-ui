---
'@slipstream-ui/core': minor
---

Add SEO helpers and a `JsonLd` component (SLIP-078). `utils/seo` exports pure, router-agnostic builders: `buildSeoMetadata` (title, description, canonical, robots, Open Graph, Twitter), JSON-LD builders for Organization, WebSite, SoftwareApplication, Article, FAQPage and BreadcrumbList, plus `sitemapXml` and `robotsTxt` serializers. `JsonLd` renders schema.org objects as an escape-safe `application/ld+json` script.
