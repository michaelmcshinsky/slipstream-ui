'use client';

import { AudioEmbed } from '@slipstream-ui/core';
import { DemoCard } from '@/components/demo-card';

export default function Demo() {
  return (
    <DemoCard
      title="Podcast episode"
      code={`<AudioEmbed
  src="/episodes/1.mp3"
  title="Episode 1: Foundations"
  description="A walkthrough of the core primitives."
  transcript={<a href="/episodes/1/transcript">Read the transcript</a>}
/>`}
      preview={
        <AudioEmbed
          src="/demo-beep.wav"
          title="Demo: a short tone"
          description="A generated 0.4s sine wave proving the player works."
          transcript={
            <a href="#" onClick={(e) => e.preventDefault()}>
              Transcript (tone, so none needed)
            </a>
          }
        />
      }
    />
  );
}
