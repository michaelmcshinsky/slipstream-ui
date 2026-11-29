import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from 'jest-axe';
import { VideoTestimonial } from './VideoTestimonial';

describe('VideoTestimonial', () => {
  it('renders a native video with controls, no autoplay and a poster', () => {
    const { container } = render(
      <VideoTestimonial
        src="/talks/ada.mp4"
        poster="/talks/ada.jpg"
        name="Ada Lovelace"
        role="CTO"
        company="Acme"
        quote="It cut our review time in half."
        transcript={<a href="/talks/ada/transcript">Read transcript</a>}
      />
    );
    const video = container.querySelector('video');
    expect(video).not.toBeNull();
    expect(video).toHaveAttribute('controls');
    expect(video).toHaveAttribute('preload', 'none');
    expect(video).not.toHaveAttribute('autoplay');
    expect(video).toHaveAttribute('poster', '/talks/ada.jpg');
    expect(video).toHaveAttribute('src', '/talks/ada.mp4');
    expect(screen.getByText(/It cut our review time/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Read transcript' })).toHaveAttribute(
      'href',
      '/talks/ada/transcript'
    );
    expect(screen.getByText('Ada Lovelace')).toBeInTheDocument();
    expect(screen.getByText('CTO, Acme')).toBeInTheDocument();
  });

  it('renders children as a custom embed inside the frame', () => {
    const { container } = render(
      <VideoTestimonial name="Grace">
        <iframe title="Interview" src="https://example.com/embed" />
      </VideoTestimonial>
    );
    expect(container.querySelector('iframe')).not.toBeNull();
    expect(container.querySelector('video')).toBeNull();
  });

  it('shows the poster image when only a poster is provided', () => {
    const { container } = render(<VideoTestimonial name="Alan" poster="/alan.jpg" />);
    const img = container.querySelector('img');
    expect(img).toHaveAttribute('src', '/alan.jpg');
  });

  it('exposes the video region with an accessible name', () => {
    const { container } = render(
      <VideoTestimonial src="/x.mp4" name="Katherine Johnson" />
    );
    expect(container.querySelector('[aria-label="Katherine Johnson"]')).not.toBeNull();
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <VideoTestimonial
        src="/x.mp4"
        name="Edsger"
        quote="Reliable by design."
        transcript="Full transcript available on request."
      />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
