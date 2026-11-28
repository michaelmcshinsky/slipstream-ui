import { render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import { describe, expect, it } from 'vitest';
import { Icon } from './Icon';

const Svg = (props: React.SVGProps<SVGSVGElement>) => (
  <svg data-testid="svg" viewBox="0 0 24 24" {...props} />
);

describe('Icon', () => {
  it('renders children svg at the default md size', () => {
    const { container } = render(
      <Icon>
        <Svg />
      </Icon>
    );
    expect(container.querySelector('svg')).toBeInTheDocument();
    expect(container.firstChild).toHaveClass('[&_svg]:h-4');
  });

  it('applies size and tone classes', () => {
    const { container } = render(
      <Icon size="lg" tone="success">
        <Svg />
      </Icon>
    );
    expect(container.firstChild).toHaveClass('[&_svg]:h-5', 'text-success-ink');
  });

  it('renders an icon component via the icon prop', () => {
    render(<Icon icon={Svg} data-testid="icon" />);
    expect(screen.getByTestId('svg')).toBeInTheDocument();
  });

  it('is aria-hidden by default', () => {
    const { container } = render(
      <Icon>
        <Svg />
      </Icon>
    );
    expect(container.firstChild).toHaveAttribute('aria-hidden', 'true');
  });

  it('exposes role=img with a name when label is set', () => {
    render(
      <Icon label="Verified badge">
        <Svg />
      </Icon>
    );
    expect(screen.getByRole('img', { name: 'Verified badge' })).toBeInTheDocument();
  });

  it('forwards className', () => {
    const { container } = render(
      <Icon className="ml-2">
        <Svg />
      </Icon>
    );
    expect(container.firstChild).toHaveClass('ml-2');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <Icon label="Star">
        <Svg />
      </Icon>
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
