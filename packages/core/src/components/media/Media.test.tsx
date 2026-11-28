import { render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import { describe, expect, it } from 'vitest';
import { Media } from './Media';

describe('Media', () => {
  it('renders an aspect-ratio frame with the default video preset', () => {
    const { container } = render(<Media src="/a.jpg" alt="A photo" />);
    const frame = container.querySelector('.aspect-video');
    expect(frame).toBeInTheDocument();
    expect(frame).toHaveClass('overflow-hidden', 'rounded-lg');
  });

  it('reserves space for custom aspect ratios', () => {
    const { container } = render(<Media aspect="1/1" src="/a.jpg" alt="Square" />);
    expect(container.querySelector('[style*="aspect-ratio"]')).toBeInTheDocument();
  });

  it('renders src through the Image fallback chain', () => {
    render(<Media src="/a.jpg" alt="A photo" priority sizes="100vw" />);
    const img = screen.getByRole('img', { name: 'A photo' });
    expect(img).toHaveAttribute('src', '/a.jpg');
    expect(img).toHaveAttribute('loading', 'eager');
  });

  it('renders arbitrary children inside the frame', () => {
    render(
      <Media aspect="video">
        <video data-testid="clip" title="Clip" />
      </Media>
    );
    expect(screen.getByTestId('clip')).toBeInTheDocument();
  });

  it('shows fallback content when src is absent', () => {
    render(<Media fallback={<div data-testid="placeholder">No art</div>} />);
    expect(screen.getByTestId('placeholder')).toBeInTheDocument();
  });

  it('renders caption and credit via Figure', () => {
    render(<Media src="/a.jpg" alt="A" caption="The floor" credit="Staff" />);
    const caption = document.querySelector('figcaption');
    expect(caption).toHaveTextContent('The floor');
    expect(caption).toHaveTextContent('Staff');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <Media src="/a.jpg" alt="Described photo" caption="Caption" />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
