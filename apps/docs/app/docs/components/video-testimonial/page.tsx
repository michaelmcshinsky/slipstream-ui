import type { Metadata } from 'next';
import Demo from './demo';
import { ComponentPage } from '@/components/component-page';
import { getRegistryManifest } from '@/lib/registry-manifests.generated';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/components/video-testimonial', {
  title: 'VideoTestimonial',
  description:
    'Video testimonial card with aspect frame, native controls, attribution and transcript slot — customer proof for marketing pages.',
});

export default function Page() {
  return (
    <ComponentPage
      manifest={getRegistryManifest('video-testimonial')}
      id="video-testimonial"
      title="VideoTestimonial"
      description="Customer-proof video in a card: aspect-video frame with native controls (or a custom embed), avatar attribution, quote and transcript slot. Never autoplays."
      npmPackages="@slipstream-ui/core"
      propsRows={[
        { name: 'src', type: 'string', description: 'Video file URL rendered with native controls and preload="none".' },
        { name: 'poster', type: 'string', description: 'Poster frame before playback; frame image when src is absent.' },
        { name: 'name', type: 'string', description: 'Person quoted — also labels the video region.' },
        { name: 'role', type: 'string', description: 'Role or title.' },
        { name: 'company', type: 'string', description: 'Company or organization name.' },
        { name: 'avatarSrc', type: 'string', description: 'Avatar image URL through Avatar’s fallback chain.' },
        { name: 'avatarFallback', type: 'ReactNode', description: 'Fallback content when avatarSrc is absent or fails.' },
        { name: 'quote', type: 'string', description: 'Testimonial copy as a blockquote under the attribution.' },
        { name: 'transcript', type: 'ReactNode', description: 'Transcript link or inline text — provide one for WCAG coverage.' },
        { name: 'children', type: 'ReactNode', description: 'Custom embed rendered inside the frame instead of src.' },
        { name: 'className', type: 'string', description: 'Additional CSS classes to apply.' },
      ]}
      accessibility={[
        'Native <video controls> is fully keyboard operable; custom embeds must provide equivalent controls.',
        'The transcript slot is the text alternative WCAG expects for meaningful video.',
        'The frame carries aria-label={name} so the video region has an accessible name.',
      ]}
    >
      <Demo />
    </ComponentPage>
  );
}
