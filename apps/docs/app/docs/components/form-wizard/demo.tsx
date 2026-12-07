'use client';

import { useState } from 'react';
import { FormField, FormWizard, Input, ResultPanel, type FormWizardStep } from '@slipstream-ui/core';
import { DemoCard } from '@/components/demo-card';

function WizardDemo() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  const steps: FormWizardStep[] = [
    {
      id: 'account',
      label: 'Account',
      content: (
        <FormField id="wiz-email" label="Email" required hint="We will only use it for your account.">
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
        </FormField>
      ),
    },
    {
      id: 'profile',
      label: 'Profile',
      content: (
        <FormField id="wiz-name" label="Display name">
          <Input placeholder="Ada Lovelace" />
        </FormField>
      ),
    },
    {
      id: 'review',
      label: 'Review',
      content: <p className="text-sm text-muted-foreground">Check your details, then finish.</p>,
    },
  ];

  if (done) {
    return (
      <ResultPanel status="success" title="Wizard complete">
        Email: {email || '—'}
      </ResultPanel>
    );
  }

  return (
    <FormWizard
      steps={steps}
      validateStep={(i) => i !== 0 || /.+@.+\..+/.test(email)}
      onComplete={() => setDone(true)}
    />
  );
}

export default function Demo() {
  return (
    <DemoCard
      code={`const steps: FormWizardStep[] = [
  { id: 'account', label: 'Account', content: <AccountFields /> },
  { id: 'profile', label: 'Profile', content: <ProfileFields /> },
  { id: 'review', label: 'Review', content: <Review /> },
];

<FormWizard
  steps={steps}
  validateStep={(i) => i !== 0 || emailIsValid}
  onComplete={submit}
/>`}
      preview={<WizardDemo />}
    />
  );
}
