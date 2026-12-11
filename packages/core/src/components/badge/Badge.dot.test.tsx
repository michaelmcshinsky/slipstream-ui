import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Badge } from './Badge';

describe('Badge dot colour override', () => {
  it('applies dotClassName to the decorative dot', () => {
    const { container } = render(<Badge dot dotClassName="bg-success-700">New</Badge>);
    expect(container.querySelector('span[aria-hidden="true"]')).toHaveClass('bg-success-700');
    expect(screen.getByText('New')).toBeInTheDocument();
  });
});
