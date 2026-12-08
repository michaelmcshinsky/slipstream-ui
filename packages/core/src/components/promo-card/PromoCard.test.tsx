import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from 'jest-axe';
import { PromoCard } from './PromoCard';

describe('PromoCard', () => {
  it('renders title, eyebrow, description and actions', () => {
    render(
      <PromoCard
        title="New guide: shipping forms"
        eyebrow="Guide"
        description="A field guide to conversion-ready forms."
        actions={<button type="button">Read the guide</button>}
      />
    );
    expect(screen.getByText('New guide: shipping forms')).toBeInTheDocument();
    expect(screen.getByText('Guide')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Read the guide' })).toBeInTheDocument();
  });

  it('applies tone classes', () => {
    const { container, rerender } = render(<PromoCard title="T" tone="brand" />);
    expect(container.querySelector('aside')).toHaveClass('bg-primary');
    rerender(<PromoCard title="T" tone="inverse" />);
    expect(container.querySelector('aside')).toHaveClass('bg-foreground');
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <PromoCard title="Webinar" description="Live next week" actions={<a href="/rsvp">RSVP</a>} />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
