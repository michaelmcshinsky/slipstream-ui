'use client';

import { Media } from '@slipstream-ui/core';
import { DemoCard } from '@/components/demo-card';

// Inline SVG so the demo needs no binary asset.
const photoSrc = `data:image/svg+xml;utf8,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='640' height='360'><rect width='640' height='360' fill='%231e293b'/><circle cx='320' cy='140' r='60' fill='%23f59e0b'/><rect y='260' width='640' height='100' fill='%230f172a'/><text x='320' y='80' font-size='28' text-anchor='middle' fill='white' font-family='system-ui'>Studio floor</text></svg>"
)}`;

export default function Demo() {
  return (
    <DemoCard
      title="Captioned image and custom aspect"
      code={`<Media
  src="/photos/studio.jpg"
  alt="Dance studio floor"
  aspect="wide"
  caption="The practice floor"
  credit="Photo: studio archive"
/>`}
      preview={
        <div className="grid w-full max-w-2xl gap-6 sm:grid-cols-2">
          <Media
            src={photoSrc}
            alt="Dance studio floor at dusk"
            aspect="video"
            caption="The practice floor"
            credit="Photo: studio archive"
          />
          <Media aspect="1/1">
            <div className="flex h-full w-full items-center justify-center bg-muted text-sm text-muted-foreground">
              Arbitrary children media
            </div>
          </Media>
        </div>
      }
    />
  );
}
