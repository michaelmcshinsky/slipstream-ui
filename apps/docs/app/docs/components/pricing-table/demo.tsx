'use client';

import { PricingTable, type PricingTier } from '@slipstream-ui/core';
import { DemoCard } from '@/components/demo-card';

const tiers: PricingTier[] = [
  {
    name: 'Starter',
    description: 'For side projects',
    monthlyPrice: '$0',
    annualPrice: '$0',
    priceSuffix: '/mo',
    features: ['3 projects', 'Community support', { label: 'SSO', included: false }],
    ctaHref: '#',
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
    ctaHref: '#',
    ctaLabel: 'Go Pro',
  },
  {
    name: 'Enterprise',
    description: 'For regulated orgs',
    monthlyPrice: 'Custom',
    features: ['Everything in Pro', 'Dedicated support', 'SLA'],
    ctaHref: '#',
    ctaLabel: 'Contact sales',
  },
];

export default function Demo() {
  return (
    <DemoCard
      title="Three tiers with billing toggle"
      code={`<PricingTable
  tiers={[
    { name: 'Starter', monthlyPrice: '$0', annualPrice: '$0', features: ['3 projects'], ctaHref: '/signup', ctaLabel: 'Start free' },
    { name: 'Pro', monthlyPrice: '$29', annualPrice: '$23', priceSuffix: '/seat/mo', features: ['Unlimited projects', 'SSO'], highlight: true, ctaHref: '/pricing/pro', ctaLabel: 'Go Pro' },
    { name: 'Enterprise', monthlyPrice: 'Custom', features: ['Everything in Pro', 'SLA'], ctaHref: '/contact', ctaLabel: 'Contact sales' },
  ]}
/>`}
      preview={<PricingTable tiers={tiers} />}
    />
  );
}
