import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from 'jest-axe';
import { AudioEmbed } from './AudioEmbed';

describe('AudioEmbed', () => {
  it('renders a native audio element with controls and no autoplay', () => {
    const { container } = render(
      <AudioEmbed
        src="/episodes/1.mp3"
        title="Episode 1: Foundations"
        description="A walkthrough of the core primitives."
        transcript={<a href="/episodes/1/transcript">Read the transcript</a>}
      />
    );
    const audio = container.querySelector('audio');
    expect(audio).not.toBeNull();
    expect(audio).toHaveAttribute('controls');
    expect(audio).toHaveAttribute('preload', 'none');
    expect(audio).not.toHaveAttribute('autoplay');
    expect(audio).toHaveAttribute('src', '/episodes/1.mp3');
    expect(audio).toHaveAttribute('aria-label', 'Episode 1: Foundations');
    expect(screen.getByText('Episode 1: Foundations')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Read the transcript' })).toHaveAttribute(
      'href',
      '/episodes/1/transcript'
    );
  });

  it('renders artwork when provided', () => {
    const { container } = render(
      <AudioEmbed src="/a.mp3" title="Show" artwork={<div data-testid="art">cover</div>} />
    );
    expect(screen.getByTestId('art')).toBeInTheDocument();
    expect(container.querySelector('figure')).not.toBeNull();
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <AudioEmbed src="/a.mp3" title="Interview" transcript="Transcript on request." />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
