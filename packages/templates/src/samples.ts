import type { PageChrome, PageContent } from './types';

export const SAMPLE_CHROME: PageChrome = {
  brand: { label: 'Northwind', href: '/' },
  nav: [
    { label: 'Platform', href: '/platform' },
    { label: 'Industries', href: '/industries' },
    { label: 'Resources', href: '/resources' },
    { label: 'Pricing', href: '/pricing' },
  ],
  actions: [
    { label: 'Sign in', href: '/sign-in' },
    { label: 'Request a demo', href: '/demo' },
  ],
  footer: {
    tagline: 'Operational software for growing teams.',
    columns: [
      {
        title: 'Product',
        links: [
          { label: 'Platform', href: '/platform' },
          { label: 'Pricing', href: '/pricing' },
          { label: 'Changelog', href: '/changelog' },
        ],
      },
      {
        title: 'Company',
        links: [
          { label: 'About', href: '/about' },
          { label: 'Careers', href: '/careers' },
          { label: 'Contact', href: '/contact' },
        ],
      },
    ],
    legal: '© 2026 Northwind. All rights reserved.',
  },
};

const image = { src: '/images/placeholder.svg', alt: 'Workspace dashboard preview' };

export const SAMPLE_LANDING: PageContent<'landing'> = {
  template: 'landing',
  seo: {
    title: 'Northwind | Operations software for growing teams',
    description: 'Plan work, track revenue and keep every team aligned in one workspace.',
    canonical: 'https://example.com/',
  },
  chrome: SAMPLE_CHROME,
  sections: [
    {
      kind: 'hero',
      eyebrow: 'New: revenue planning',
      title: 'Run the whole business from one workspace',
      description: 'Projects, forecasts and customer context together, without another spreadsheet.',
      actions: [
        { label: 'Start free', href: '/signup' },
        { label: 'See how it works', href: '/demo' },
      ],
      media: image,
    },
    {
      kind: 'features',
      title: 'One system for the work that matters',
      description: 'Replace the handoffs between planning, delivery and finance.',
      items: [
        { title: 'Live plans', description: 'Roll up delivery against the forecast in real time.' },
        { title: 'Shared context', description: 'Every account, project and invoice in one place.' },
        { title: 'Clear ownership', description: 'Assign work with the outcome and the deadline attached.' },
      ],
    },
    {
      kind: 'stats',
      items: [
        { value: '4.2h', label: 'Saved per person each week' },
        { value: '98%', label: 'Forecast accuracy after one quarter' },
        { value: '12k', label: 'Teams running on Northwind' },
      ],
    },
    {
      kind: 'testimonial',
      quote: 'We cancelled three tools and still closed the quarter a week early.',
      name: 'Riley Chen',
      role: 'VP Operations',
      company: 'Atlas Studio',
    },
    {
      kind: 'cta',
      title: 'See your next quarter before it starts',
      description: 'Bring your current plan and leave with a working forecast in 30 minutes.',
      actions: [{ label: 'Request a demo', href: '/demo' }],
    },
    {
      kind: 'newsletter',
      title: 'Product notes, once a month',
      description: 'Short updates on planning, reporting and what we shipped.',
      placeholder: 'you@company.com',
      buttonLabel: 'Subscribe',
    },
  ],
};

export const SAMPLE_INDUSTRY_HUB: PageContent<'industry-hub'> = {
  template: 'industry-hub',
  seo: {
    title: 'Software for professional services teams',
    description: 'Plan utilization, protect margin and keep every client engagement on track.',
    canonical: 'https://example.com/industries/professional-services',
  },
  chrome: SAMPLE_CHROME,
  sections: [
    {
      kind: 'page-header',
      eyebrow: 'Industries',
      title: 'Professional services',
      description: 'A workspace built for billable teams, fixed-fee engagements and utilization targets.',
      breadcrumbs: [
        { label: 'Home', href: '/' },
        { label: 'Industries', href: '/industries' },
      ],
      actions: [{ label: 'Talk to sales', href: '/contact' }],
    },
    {
      kind: 'features',
      title: 'Built around utilization and margin',
      items: [
        { title: 'Resource planning', description: 'See who is staffed before the proposal goes out.' },
        { title: 'Engagement health', description: 'Track scope, hours and budget against one baseline.' },
        { title: 'Client reporting', description: 'Share a clean status page without rebuilding it every month.' },
      ],
    },
    {
      kind: 'stats',
      items: [
        { value: '18%', label: 'Average margin improvement' },
        { value: '3 days', label: 'Faster month-end close' },
      ],
    },
    {
      kind: 'cta',
      title: 'Bring your engagement data',
      description: 'We will map one active client to a working plan in the first session.',
      actions: [{ label: 'Book a working session', href: '/contact' }],
    },
  ],
};

export const SAMPLE_RESOURCE_HUB: PageContent<'resource-hub'> = {
  template: 'resource-hub',
  seo: {
    title: 'Operations resources and guides',
    description: 'Playbooks, benchmarks and templates for planning and delivery teams.',
    canonical: 'https://example.com/resources',
  },
  chrome: SAMPLE_CHROME,
  sections: [
    {
      kind: 'page-header',
      eyebrow: 'Resources',
      title: 'Guides for calmer operations',
      description: 'Practical writing on planning, forecasting and keeping teams aligned.',
    },
    {
      kind: 'cards',
      variant: 'article',
      title: 'Latest resources',
      items: [
        {
          title: 'The weekly operating rhythm',
          href: '/resources/weekly-operating-rhythm',
          description: 'A 45-minute cadence that keeps plans current.',
          eyebrow: 'Playbook',
          meta: '8 min read',
        },
        {
          title: 'Forecast accuracy benchmark',
          href: '/resources/forecast-accuracy',
          description: 'What good looks like across 120 operations teams.',
          eyebrow: 'Report',
          meta: '12 min read',
        },
        {
          title: 'Hiring the first operations lead',
          href: '/resources/first-ops-lead',
          description: 'Signals, scope and the first 90 days.',
          eyebrow: 'Guide',
          meta: '6 min read',
        },
      ],
    },
    {
      kind: 'newsletter',
      title: 'The monthly operations brief',
      description: 'One email with the new guides and benchmarks.',
      buttonLabel: 'Get the brief',
    },
  ],
};

export const SAMPLE_ARTICLE: PageContent<'article'> = {
  template: 'article',
  seo: {
    title: 'The weekly operating rhythm',
    description: 'A simple cadence for keeping plans, delivery and finance aligned every week.',
    canonical: 'https://example.com/resources/weekly-operating-rhythm',
  },
  chrome: SAMPLE_CHROME,
  sections: [
    {
      kind: 'page-header',
      eyebrow: 'Playbook',
      title: 'The weekly operating rhythm',
      description: 'A 45-minute cadence that keeps plans current and decisions close to the work.',
      breadcrumbs: [
        { label: 'Resources', href: '/resources' },
        { label: 'Playbooks', href: '/resources/playbooks' },
      ],
    },
    {
      kind: 'prose',
      blocks: [
        { type: 'paragraph', text: 'Most planning breaks between meetings, not inside them.' },
        { type: 'heading', level: 2, text: 'Start from decisions, not status' },
        {
          type: 'paragraph',
          text: 'Every agenda item should change a number, unblock a person or close a decision.',
        },
        { type: 'heading', level: 2, text: 'The 45-minute shape' },
        {
          type: 'list',
          items: [
            'Five minutes: what changed since last week.',
            'Fifteen minutes: the two decisions that need the room.',
            'Twenty minutes: owners commit to the next checkpoint.',
            'Five minutes: confirm the notes and the follow-ups.',
          ],
        },
        {
          type: 'quote',
          text: 'The meeting is not the work. The meeting is where the work gets unblocked.',
          cite: 'Operations lead, Atlas Studio',
        },
      ],
    },
    {
      kind: 'testimonial',
      quote: 'We kept the same plan for a full quarter for the first time.',
      name: 'Riley Chen',
      role: 'VP Operations',
      company: 'Atlas Studio',
    },
    {
      kind: 'newsletter',
      title: 'Get the next playbook',
      description: 'One practical operations guide each month.',
    },
  ],
};

export const SAMPLE_DIRECTORY: PageContent<'directory'> = {
  template: 'directory',
  seo: {
    title: 'Operations consultants directory',
    description: 'Find vetted consultants by region, specialty and engagement size.',
    canonical: 'https://example.com/directory',
  },
  chrome: SAMPLE_CHROME,
  sections: [
    {
      kind: 'page-header',
      eyebrow: 'Directory',
      title: 'Operations consultants',
      description: 'Independent operators and firms who install planning systems without adding headcount.',
    },
    {
      kind: 'cards',
      variant: 'entity',
      title: 'Results',
      columns: 3,
      items: [
        {
          name: 'Atlas Studio',
          entityType: 'Consultancy',
          href: '/directory/atlas-studio',
          location: 'Denver, CO',
          description: 'Forecasting and revenue operations for Series A to C teams.',
          tags: ['Forecasting', 'RevOps'],
          stats: [{ label: 'Engagements', value: '42' }],
        },
        {
          name: 'Fieldnote',
          entityType: 'Independent',
          href: '/directory/fieldnote',
          location: 'Remote',
          description: 'Weekly operating cadences for founder-led teams.',
          tags: ['Cadence', 'Coaching'],
        },
        {
          name: 'Longview Partners',
          entityType: 'Firm',
          href: '/directory/longview',
          location: 'Toronto, ON',
          description: 'Finance transformation for professional services.',
          tags: ['Finance', 'Services'],
        },
      ],
    },
    {
      kind: 'cta',
      title: 'Run a directory of your own',
      description: 'The same list, filter and profile patterns ship with the library.',
      actions: [{ label: 'See the template', href: '/docs/templates' }],
    },
  ],
};

export const SAMPLE_PROFILE: PageContent<'profile'> = {
  template: 'profile',
  seo: {
    title: 'Atlas Studio | Operations consultants',
    description: 'Forecasting and revenue operations for Series A to C teams.',
    canonical: 'https://example.com/directory/atlas-studio',
  },
  chrome: SAMPLE_CHROME,
  sections: [
    {
      kind: 'page-header',
      eyebrow: 'Consultancy',
      title: 'Atlas Studio',
      description: 'Forecasting and revenue operations for Series A to C teams.',
      breadcrumbs: [
        { label: 'Directory', href: '/directory' },
        { label: 'Atlas Studio', href: '/directory/atlas-studio' },
      ],
      actions: [{ label: 'Visit website', href: 'https://example.com', external: true }],
    },
    {
      kind: 'prose',
      blocks: [
        { type: 'paragraph', text: 'Atlas Studio installs a repeatable operating cadence and leaves the team owning it.' },
        { type: 'heading', level: 2, text: 'How they work' },
        {
          type: 'list',
          items: [
            'Two-week diagnostic with the finance and delivery leads.',
            'A working forecast model built on current systems.',
            'Weekly coaching until the cadence runs without them.',
          ],
        },
      ],
    },
    {
      kind: 'stats',
      items: [
        { value: '42', label: 'Engagements completed' },
        { value: '9 yrs', label: 'Average operator experience' },
      ],
    },
    {
      kind: 'contact',
      items: [
        { label: 'Website', value: 'atlas-studio.example', href: 'https://example.com' },
        { label: 'Email', value: 'hello@atlas-studio.example', href: 'mailto:hello@atlas-studio.example' },
      ],
    },
    {
      kind: 'cta',
      title: 'Work with Atlas Studio',
      description: 'Book a 30-minute scoping call.',
      actions: [{ label: 'Contact', href: 'mailto:hello@atlas-studio.example' }],
    },
  ],
};

export const SAMPLE_TRENDS: PageContent<'trends'> = {
  template: 'trends',
  seo: {
    title: 'Revenue trends | Northwind',
    description: 'Monthly recurring revenue, pipeline and expansion by segment.',
    canonical: 'https://example.com/app/trends',
  },
  sections: [
    {
      kind: 'dashboard',
      sidebarLabel: 'Workspace',
      nav: [
        { label: 'Overview', href: '/app' },
        { label: 'Trends', href: '/app/trends', active: true },
        { label: 'Accounts', href: '/app/accounts', badge: '12' },
        { label: 'Reports', href: '/app/reports' },
      ],
      title: 'Revenue trends',
      description: 'Monthly recurring revenue and expansion by segment.',
      metrics: [
        { label: 'MRR', value: '$482k', delta: '+8.2%', trend: 'up', tone: 'success' },
        { label: 'Net retention', value: '112%', delta: '+3 pts', trend: 'up' },
        { label: 'Pipeline', value: '$1.4M', delta: '-2.1%', trend: 'down', tone: 'warning' },
      ],
      chart: {
        kind: 'chart',
        type: 'line',
        title: 'Recurring revenue',
        description: 'Last six months, all segments.',
        xKey: 'month',
        data: [
          { month: 'Jul', mrr: 388 },
          { month: 'Aug', mrr: 402 },
          { month: 'Sep', mrr: 421 },
          { month: 'Oct', mrr: 446 },
          { month: 'Nov', mrr: 461 },
          { month: 'Dec', mrr: 482 },
        ],
        series: [{ key: 'mrr', label: 'MRR' }],
        format: 'currency',
        currency: 'USD',
      },
      table: {
        kind: 'table',
        caption: 'Revenue by segment',
        columns: [
          { key: 'segment', label: 'Segment' },
          { key: 'accounts', label: 'Accounts', align: 'right' },
          { key: 'mrr', label: 'MRR', align: 'right' },
        ],
        rows: [
          { id: 'startup', segment: 'Startup', accounts: 84, mrr: '$142k' },
          { id: 'growth', segment: 'Growth', accounts: 56, mrr: '$218k' },
          { id: 'enterprise', segment: 'Enterprise', accounts: 12, mrr: '$122k' },
        ],
      },
    },
  ],
};

export const SAMPLE_LEAD_FORM: PageContent<'lead-form'> = {
  template: 'lead-form',
  seo: {
    title: 'Request a Northwind demo',
    description: 'Tell us about your team and we will map one workflow to a working demo.',
    canonical: 'https://example.com/demo',
  },
  chrome: SAMPLE_CHROME,
  sections: [
    {
      kind: 'hero',
      eyebrow: 'Demo',
      title: 'See Northwind with your own workflow',
      description: 'A 30-minute working session, not a slide deck.',
    },
    {
      kind: 'form',
      title: 'Tell us about the team',
      description: 'We will reply within one business day.',
      submitLabel: 'Request demo',
      action: '/api/demo',
      method: 'post',
      fields: [
        { name: 'name', label: 'Name', type: 'text', required: true, half: true },
        { name: 'email', label: 'Work email', type: 'email', required: true, half: true },
        { name: 'company', label: 'Company', type: 'text', required: true, half: true },
        { name: 'teamSize', label: 'Team size', type: 'text', half: true },
        {
          name: 'context',
          label: 'What are you trying to fix?',
          type: 'textarea',
          hint: 'A sentence or two is enough.',
        },
      ],
    },
    {
      kind: 'contact',
      items: [
        { label: 'Email', value: 'sales@example.com', href: 'mailto:sales@example.com' },
        { label: 'Phone', value: '+1 (555) 010-2040', href: 'tel:+15550102040' },
      ],
    },
  ],
};

export const SAMPLE_CALCULATOR: PageContent<'calculator'> = {
  template: 'calculator',
  seo: {
    title: 'Operations savings calculator',
    description: 'Estimate the hours and cost saved by removing manual status reporting.',
    canonical: 'https://example.com/calculator',
  },
  chrome: SAMPLE_CHROME,
  sections: [
    {
      kind: 'page-header',
      eyebrow: 'Calculator',
      title: 'What is manual reporting costing you?',
      description: 'Adjust the inputs to estimate the annual cost of status collection.',
    },
    {
      kind: 'calculator',
      title: 'Estimate your savings',
      description: 'A directional estimate based on loaded hourly cost.',
      currency: 'USD',
      locale: 'en-US',
      resultLabel: 'Estimated annual cost',
      resultDescription: 'Move the sliders to match your team.',
      formula: {
        kind: 'annual-labor-cost',
        peopleInput: 'people',
        hoursInput: 'hours',
        costInput: 'cost',
      },
      assumptions: [
        'Loaded hourly cost includes salary, benefits and overhead.',
        'Excludes tooling and onboarding time.',
      ],
      inputs: [
        {
          id: 'people',
          label: 'People reporting status',
          min: 1,
          max: 100,
          step: 1,
          defaultValue: 12,
          unitAmount: 0,
          format: 'number',
        },
        {
          id: 'hours',
          label: 'Hours per person each week',
          min: 0,
          max: 20,
          step: 0.5,
          defaultValue: 3.5,
          unitAmount: 0,
          format: 'number',
        },
        {
          id: 'cost',
          label: 'Loaded hourly cost',
          min: 25,
          max: 250,
          step: 5,
          defaultValue: 85,
          unitAmount: 1,
          format: 'currency',
        },
      ],
    },
    {
      kind: 'faq',
      title: 'How the estimate works',
      items: [
        {
          question: 'What counts as status reporting?',
          answer: 'Any recurring manual collection of progress, metrics or blockers.',
        },
        {
          question: 'Can I change the currency?',
          answer: 'Yes. Pass currency and locale on the calculator section.',
        },
      ],
    },
  ],
};

export const SAMPLE_PRICING: PageContent<'pricing'> = {
  template: 'pricing',
  seo: {
    title: 'Pricing and plans',
    description: 'Simple plans for small teams through to enterprise operations.',
    canonical: 'https://example.com/pricing',
  },
  chrome: SAMPLE_CHROME,
  sections: [
    {
      kind: 'hero',
      align: 'center',
      title: 'Pricing that scales with the team',
      description: 'Start free, add seats when the cadence sticks.',
    },
    {
      kind: 'pricing',
      title: 'Plans',
      billing: 'auto',
      tiers: [
        {
          name: 'Starter',
          description: 'For one team finding its rhythm.',
          monthlyPrice: '$0',
          annualPrice: '$0',
          priceSuffix: '/mo',
          features: ['Up to 5 people', 'One workspace', 'Weekly cadence templates'],
          cta: { label: 'Start free', href: '/signup' },
        },
        {
          name: 'Growth',
          description: 'For teams running the whole operating rhythm.',
          monthlyPrice: '$24',
          annualPrice: '$19',
          priceSuffix: '/seat/mo',
          features: ['Unlimited workspaces', 'Forecasting and reporting', 'Priority support'],
          highlight: true,
          cta: { label: 'Start trial', href: '/signup?plan=growth' },
        },
        {
          name: 'Enterprise',
          description: 'For multi-team operations with security review.',
          priceSuffix: '',
          features: ['SSO and SCIM', 'Audit log', 'Dedicated success manager'],
          cta: { label: 'Talk to sales', href: '/contact' },
        },
      ],
    },
    {
      kind: 'faq',
      title: 'Pricing questions',
      items: [
        { question: 'Can we change plans later?', answer: 'Yes, upgrades apply immediately and downgrades at renewal.' },
        { question: 'Do you offer annual invoicing?', answer: 'Yes, annual plans can be invoiced with a purchase order.' },
      ],
    },
    {
      kind: 'cta',
      title: 'Not sure which plan fits?',
      description: 'Tell us how the team works and we will recommend one.',
      actions: [{ label: 'Talk to sales', href: '/contact' }],
    },
  ],
};

export const SAMPLE_CAREERS: PageContent<'careers'> = {
  template: 'careers',
  seo: {
    title: 'Careers at Northwind',
    description: 'Remote-first roles building calm operations software.',
    canonical: 'https://example.com/careers',
  },
  chrome: SAMPLE_CHROME,
  sections: [
    {
      kind: 'page-header',
      eyebrow: 'Careers',
      title: 'Build the calmest operations software',
      description: 'Remote-first, small teams, long stretches of focused work.',
    },
    {
      kind: 'features',
      title: 'How we work',
      items: [
        { title: 'Written first', description: 'Decisions live in docs, not meetings.' },
        { title: 'Small teams', description: 'Three to five people own an outcome end to end.' },
        { title: 'Sustainable pace', description: 'No heroics, no permanent crunch.' },
      ],
    },
    {
      kind: 'cards',
      variant: 'team',
      title: 'The team',
      items: [
        { name: 'Riley Chen', role: 'VP Operations' },
        { name: 'Sam Patel', role: 'Staff Engineer' },
        { name: 'Morgan Lee', role: 'Design Lead' },
      ],
    },
    {
      kind: 'cards',
      variant: 'article',
      title: 'Open roles',
      items: [
        {
          title: 'Senior product engineer',
          href: '/careers/senior-product-engineer',
          description: 'Own a product area end to end.',
          meta: 'Remote · Full-time',
        },
        {
          title: 'Operations generalist',
          href: '/careers/operations-generalist',
          description: 'Keep the internal cadence running.',
          meta: 'Remote · Full-time',
        },
      ],
    },
    {
      kind: 'cta',
      title: 'No role that fits?',
      description: 'Send a note about the work you want to do.',
      actions: [{ label: 'Contact us', href: '/contact' }],
    },
  ],
};

export const SAMPLE_PAGES = {
  landing: SAMPLE_LANDING,
  'industry-hub': SAMPLE_INDUSTRY_HUB,
  'resource-hub': SAMPLE_RESOURCE_HUB,
  article: SAMPLE_ARTICLE,
  directory: SAMPLE_DIRECTORY,
  profile: SAMPLE_PROFILE,
  trends: SAMPLE_TRENDS,
  'lead-form': SAMPLE_LEAD_FORM,
  calculator: SAMPLE_CALCULATOR,
  pricing: SAMPLE_PRICING,
  careers: SAMPLE_CAREERS,
} as const;
