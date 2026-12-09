import { render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { axe } from 'jest-axe';
import { PricingTable, type PricingTier } from './PricingTable';

const tiers: PricingTier[] = [
  {
    name: 'Starter',
    description: 'For side projects',
    monthlyPrice: '$0',
    annualPrice: '$0',
    priceSuffix: '/mo',
    features: ['3 projects', 'Community support', { label: 'SSO', included: false }],
    ctaHref: '/signup',
    ctaLabel: 'Start free',
  },
  {
    name: 'Pro',
    description: 'For growing teams',
    monthlyPrice: '$29',
    annualPrice: '$23',
    priceSuffix: '/seat/mo',
    features: ['Unlimited projects', 'Priority support', 'SSO'],
    highlight: true,
    ctaHref: '/pricing/pro',
    ctaLabel: 'Go Pro',
  },
];

describe('PricingTable', () => {
  it('renders tiers with prices, features and CTAs', () => {
    render(<PricingTable tiers={tiers} />);
    expect(screen.getByText('Starter')).toBeInTheDocument();
    expect(screen.getByText('Pro')).toBeInTheDocument();
    expect(screen.getByText('$29')).toBeInTheDocument();
    expect(screen.getByText('/seat/mo')).toBeInTheDocument();
    expect(screen.getByText('Unlimited projects')).toBeInTheDocument();
    expect(screen.getByText('Most popular')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Go Pro' })).toHaveAttribute('href', '/pricing/pro');
    expect(screen.getByRole('link', { name: 'Start free' })).toHaveAttribute('href', '/signup');
  });

  it('marks excluded features distinctly', () => {
    render(<PricingTable tiers={tiers} />);
    const excluded = screen.getAllByText('SSO').find((el) => el.closest('li')?.className.includes('text-muted-foreground'));
    expect(excluded).toBeDefined();
  });

  it('shows the billing toggle and switches displayed prices', async () => {
    const user = userEvent.setup();
    render(<PricingTable tiers={tiers} />);
    // Default monthly.
    expect(screen.getByText('$29')).toBeInTheDocument();
    expect(screen.queryByText('$23')).not.toBeInTheDocument();

    await user.click(screen.getByRole('radio', { name: 'Annual' }));
    expect(screen.getByText('$23')).toBeInTheDocument();
    expect(screen.queryByText('$29')).not.toBeInTheDocument();
  });

  it('accepts localized billing and highlight labels', () => {
    render(
      <PricingTable
        tiers={tiers}
        billingLabel="Période de facturation"
        monthlyLabel="Mensuel"
        annualLabel="Annuel"
        popularLabel="Le plus populaire"
      />
    );
    expect(screen.getByRole('radiogroup', { name: 'Période de facturation' })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'Mensuel' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'Annuel' })).toBeInTheDocument();
    expect(screen.getByText('Le plus populaire')).toBeInTheDocument();
  });

  it('hides the toggle when billing is forced and no tier has both prices', () => {
    const single: PricingTier[] = [
      { name: 'Only', monthlyPrice: '$5', features: [] },
    ];
    const { rerender } = render(<PricingTable tiers={single} />);
    expect(screen.queryByRole('radiogroup')).not.toBeInTheDocument();

    rerender(<PricingTable tiers={tiers} billing="annual" />);
    expect(screen.queryByRole('radiogroup')).not.toBeInTheDocument();
    expect(screen.getByText('$23')).toBeInTheDocument();
  });

  it('falls back to the available price when a period is missing', () => {
    const mixed: PricingTier[] = [
      { name: 'A', monthlyPrice: '$5', features: [] },
      { name: 'B', annualPrice: '$50', features: [] },
    ];
    render(<PricingTable tiers={mixed} />);
    expect(screen.getByText('$5')).toBeInTheDocument();
    expect(screen.getByText('$50')).toBeInTheDocument();
  });

  it('supports router link components for CTAs', () => {
    const To = ({ to, children, ...rest }: { to: string; children?: ReactNode }) => (
      <a href={to} data-to={to} {...rest}>
        {children}
      </a>
    );
    render(<PricingTable tiers={tiers} linkComponent={To} linkHrefProp="to" />);
    expect(screen.getByRole('link', { name: 'Go Pro' })).toHaveAttribute(
      'data-to',
      '/pricing/pro'
    );
  });

  it('has no axe violations', async () => {
    const { container } = render(<PricingTable tiers={tiers} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
