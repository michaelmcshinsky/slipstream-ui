'use client';

import { VideoTestimonial } from '@slipstream-ui/core';
import { DemoCard } from '@/components/demo-card';

export default function Demo() {
  return (
    <DemoCard
      title="Poster frame with attribution"
      code={`<VideoTestimonial
  src="/talks/ada.mp4"
  poster="/talks/ada.jpg"
  name="Ada Lovelace"
  role="CTO"
  company="Acme"
  avatarSrc="/ada.jpg"
  quote="It cut our review time in half."
  transcript={<a href="/talks/ada/transcript">Read transcript</a>}
/>`}
      preview={
        <div className="max-w-md">
          <VideoTestimonial
            poster="/ballroom.jpg"
            name="Ada Lovelace"
            role="CTO"
            company="Acme"
            quote="It cut our review time in half."
            transcript={<a href="#" onClick={(e) => e.preventDefault()}>Read transcript</a>}
          />
        </div>
      }
    />
  );
}
