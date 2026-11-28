import { render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import { describe, expect, it } from 'vitest';
import { IconTile } from './IconTile';

const Svg = (props: React.SVGProps<SVGSVGElement>) => <svg viewBox="0 0 24 24" {...props} />;

describe('IconTile', () => {
  it('renders children inside a tinted tile', () => {
    const { container } = render(
      <IconTile>
        <Svg />
      </IconTile>
    );
    expect(container.querySelector('svg')).toBeInTheDocument();
    expect(container.firstChild).toHaveClass('bg-muted', 'h-10', 'w-10');
  });

  it('applies tone and size variants', () => {
    const { container } = render(
      <IconTile tone="success" size="lg">
        <Svg />
      </IconTile>
    );
    expect(container.firstChild).toHaveClass('bg-success/10', 'text-success-ink', 'h-12', 'w-12');
  });

  it('renders a badge marker when provided', () => {
    render(
      <IconTile badge={3}>
        <Svg />
      </IconTile>
    );
    expect(screen.getByText('3')).toBeInTheDocument();
  });

  it('omits the badge element when badge is not set', () => {
    const { container } = render(
      <IconTile>
        <Svg />
      </IconTile>
    );
    expect(container.querySelector('.absolute')).not.toBeInTheDocument();
  });

  it('forwards className', () => {
    const { container } = render(
      <IconTile className="mr-2">
        <Svg />
      </IconTile>
    );
    expect(container.firstChild).toHaveClass('mr-2');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <IconTile tone="warning" badge="!">
        <Svg />
      </IconTile>
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
