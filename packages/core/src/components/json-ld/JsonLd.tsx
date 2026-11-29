import { serializeJsonLd, type JsonLdObject } from '../../utils/seo';

export type JsonLdProps = {
  /**
   * A schema.org object (or array of objects) built by the `utils/seo`
   * builders — `organizationJsonLd`, `articleJsonLd`, `faqJsonLd`, etc.
   */
  data: JsonLdObject | JsonLdObject[];
};

/**
 * Renders a JSON-LD `<script type="application/ld+json">` block. `<` inside
 * string values is escaped so data can never close the script tag early.
 * Render anywhere in the tree — crawlers read the markup regardless of
 * position — or use `serializeJsonLd` directly in non-React SSR.
 */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
