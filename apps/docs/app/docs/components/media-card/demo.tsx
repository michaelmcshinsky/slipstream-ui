'use client';

import { useState } from 'react';
import { Badge, IconButton, MediaCard } from '@slipstream-ui/core';
import { DemoCard } from '@/components/demo-card';

const events = [
  {
    slug: 'fall-classic',
    title: 'Fall Classic',
    description: 'Two days of waltz, foxtrot and Viennese across six heats.',
    meta: 'Mar 14–15 · Salt Lake City Convention Center',
    chips: [
      { label: 'Registration open', variant: 'outline-success' as const, dot: true },
      { label: 'Pro/Am', variant: 'outline' as const },
    ],
  },
  {
    slug: 'winter-showcase',
    title: 'Winter Showcase',
    description: 'An evening of performances open to all levels.',
    meta: 'Feb 7 · Studio Theater',
    chips: [{ label: 'Almost full', variant: 'outline-warning' as const, dot: true }],
  },
  {
    slug: 'open-floor',
    title: 'Open Floor Social',
    description: 'Drop-in practice with a live band until midnight.',
    meta: 'Every Friday · Main Hall',
    chips: [{ label: 'Weekly', variant: 'outline-info' as const }],
  },
];

export default function Demo() {
  const [saved, setSaved] = useState<string[]>([]);

  return (
    <>
      <DemoCard
        title="Event grid with seeded covers"
        preview={
          <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-3">
            {events.map((event) => (
              <MediaCard
                key={event.slug}
                href={`/events/${event.slug}`}
                title={event.title}
                description={event.description}
                cover={{ alt: `${event.title} cover`, seed: event.slug, aspect: 'video' }}
                meta={event.meta}
                chips={event.chips}
                footer="Details →"
              />
            ))}
          </div>
        }
        code={`{events.map((event) => (
  <MediaCard
    key={event.slug}
    href={event.href}
    title={event.title}
    description={event.summary}
    cover={{ src: event.imageUrl, alt: event.title, seed: event.slug }}
    meta={event.date + ' · ' + event.venue}
    chips={[{ label: 'Open', variant: 'outline-success', dot: true }]}
    footer="Details →"
  />
))}`}
        usage={`// No imageUrl? The seed picks a stable token gradient per event,
// so imageless grids still look intentional.`}
        types={`type MediaCardProps = {
  title: string;
  description?: React.ReactNode;
  href?: string;                    // whole card becomes one link
  cover?: CoverImageProps;          // src, alt, aspect, seed, mark…
  meta?: React.ReactNode;           // "Mar 14 · Salt Lake City"
  chips?: { label: string; variant?: BadgeVariant; dot?: boolean }[];
  footer?: React.ReactNode;         // non-interactive when href is set
  layout?: 'vertical' | 'row';
  linkComponent?: React.ElementType;
  linkHrefProp?: 'href' | 'to';
};`}
      />
      <DemoCard
        title="Row layout and real cover art"
        preview={
          <div className="flex w-full flex-col gap-4">
            <MediaCard
              layout="row"
              href="/articles/first-competition"
              title="Your first competition: a studio guide"
              description="What to expect from check-in to the final waltz."
              cover={{ alt: 'Article cover', seed: 'first-competition', aspect: 'square' }}
              meta="Read time 6 min"
            />
            <MediaCard
              layout="row"
              href="/events/fall-classic"
              title="Fall Classic"
              description="Two days of waltz, foxtrot and Viennese."
              meta="Mar 14–15 · Salt Lake City"
              cover={{
                src: '/ballroom.jpg',
                alt: 'Fall Classic cover',
                aspect: 'video',
              }}
              chips={[{ label: 'Open', variant: 'outline-success', dot: true }]}
            />
          </div>
        }
        code={`<MediaCard
  layout="row"
  href={article.href}
  title={article.title}
  cover={{ src: article.imageUrl, alt: article.title, seed: article.slug, aspect: 'square' }}
  meta={article.readTime}
/>

// Real art works too — broken images fall back to the seeded gradient.`}
        usage={`// layout="row" keeps a fixed-width cover beside the content -
// good for search results and compact lists.`}
      />

      <DemoCard
        title="Floating controls over the cover"
        preview={
          <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-3">
            {events.map((event) => {
              const isSaved = saved.includes(event.slug);
              return (
                <MediaCard
                  key={event.slug}
                  cardHref={`/events/${event.slug}`}
                  title={event.title}
                  description={event.description}
                  cover={{ alt: `${event.title} cover`, seed: event.slug, aspect: 'video' }}
                  meta={event.meta}
                  overlay={
                    <div className="flex items-start justify-between p-2">
                      <Badge variant="outline" size="sm" dot>
                        {event.chips[0].label}
                      </Badge>
                      <IconButton
                        label={isSaved ? `Remove ${event.title}` : `Save ${event.title}`}
                        variant={isSaved ? 'default' : 'outline'}
                        size="sm"
                        onClick={() =>
                          setSaved((current) =>
                            isSaved
                              ? current.filter((slug) => slug !== event.slug)
                              : [...current, event.slug]
                          )
                        }
                      >
                        <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className="h-4 w-4">
                          <path d="M8 13.5 3.2 8.9A3 3 0 0 1 8 4.7a3 3 0 0 1 4.8 4.2L8 13.5Z" />
                        </svg>
                      </IconButton>
                    </div>
                  }
                />
              );
            })}
          </div>
        }
        code={`<MediaCard
  cardHref={event.href}          // stretched link: whole card is clickable
  title={event.title}
  cover={{ src: event.imageUrl, alt: event.title, seed: event.slug }}
  overlay={<IconButton label="Save event" onClick={save}>♥</IconButton>}
  meta={event.venue}
/>`}
        usage={`// Use cardHref, not href, when the cover hosts controls: the title
// carries a stretched link so the buttons stay clickable and no interactive
// element nests inside an anchor. coverSlot replaces CoverImage entirely when
// the art needs its own composition.`}
        types={`type MediaCardProps = {
  title: string;
  description?: React.ReactNode;
  href?: string;                    // whole card becomes one link
  cardHref?: string;                // stretched-link variant for overlay controls
  cover?: CoverImageProps;          // src, alt, aspect, seed, mark.
  coverSlot?: React.ReactNode;      // replaces CoverImage
  overlay?: React.ReactNode;        // absolute layer over the cover
  meta?: React.ReactNode;
  chips?: { label: string; variant?: BadgeVariant; dot?: boolean }[];
  footer?: React.ReactNode;         // non-interactive when href is set
  layout?: 'vertical' | 'row';
  linkComponent?: React.ElementType;
  linkHrefProp?: 'href' | 'to';
};`}
      />
    </>
  );
}
