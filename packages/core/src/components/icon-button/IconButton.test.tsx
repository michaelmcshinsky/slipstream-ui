import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { describe, expect, it, vi } from 'vitest';
import { IconButton } from './IconButton';

const Svg = (props: React.SVGProps<SVGSVGElement>) => <svg viewBox="0 0 24 24" {...props} />;

describe('IconButton', () => {
  it('requires and applies an accessible label', () => {
    render(
      <IconButton label="Delete item">
        <Svg />
      </IconButton>
    );
    expect(screen.getByRole('button', { name: 'Delete item' })).toBeInTheDocument();
  });

  it('uses the square icon size by default', () => {
    render(
      <IconButton label="Menu">
        <Svg />
      </IconButton>
    );
    expect(screen.getByRole('button')).toHaveClass('h-10', 'w-10');
  });

  it('maps size sm/lg to square dimensions', () => {
    const { rerender } = render(
      <IconButton label="A" size="sm">
        <Svg />
      </IconButton>
    );
    expect(screen.getByRole('button')).toHaveClass('h-8', 'w-8');
    rerender(
      <IconButton label="A" size="lg">
        <Svg />
      </IconButton>
    );
    expect(screen.getByRole('button')).toHaveClass('h-11', 'w-11');
  });

  it('inherits Button variant and loading behavior', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <IconButton label="Refresh" variant="outline" onClick={onClick}>
        <Svg />
      </IconButton>
    );
    const button = screen.getByRole('button', { name: 'Refresh' });
    expect(button).toHaveClass('border');
    await user.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('disables and marks aria-busy while loading', () => {
    render(
      <IconButton label="Save" loading>
        <Svg />
      </IconButton>
    );
    const button = screen.getByRole('button', { name: 'Save' });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <IconButton label="Settings">
        <Svg />
      </IconButton>
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
