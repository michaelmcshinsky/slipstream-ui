'use client';

import { useState } from 'react';
import {
  Button,
  ConsentBanner,
  ConsentPreferencesDialog,
  ConsentProvider,
  useConsentContext,
  type ConsentCategory,
} from '@slipstream-ui/core';
import { DemoCard } from '@/components/demo-card';

const DEMO_KEY = 'slipstream-docs-consent-prefs-demo';

const categories: ConsentCategory[] = [
  { id: 'necessary', label: 'Necessary', description: 'Required for the site to work.', required: true },
  { id: 'analytics', label: 'Analytics', description: 'Usage statistics to improve the docs.' },
  { id: 'marketing', label: 'Marketing', description: 'Personalised recommendations.' },
];

function PrefsDemo() {
  const consent = useConsentContext();
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col items-start gap-3 p-4">
      {!consent.decided ? (
        <ConsentBanner
          className="static"
          title="We use cookies"
          onAccept={() => consent.setAll(true)}
          onDecline={() => consent.setAll(false)}
          onManage={() => setOpen(true)}
        >
          Choose which categories you allow.
        </ConsentBanner>
      ) : (
        <p className="text-sm text-muted-foreground">
          Stored: {JSON.stringify(consent.preferences)}
        </p>
      )}
      <Button type="button" variant="outline" size="sm" onClick={() => setOpen(true)}>
        Cookie settings
      </Button>
      <ConsentPreferencesDialog
        open={open}
        onOpenChange={setOpen}
        categories={categories}
      />
    </div>
  );
}

export default function Demo() {
  return (
    <DemoCard
      code={`const categories = [
  { id: 'necessary', label: 'Necessary', required: true },
  { id: 'analytics', label: 'Analytics' },
  { id: 'marketing', label: 'Marketing' },
];

<ConsentProvider purposes={['necessary', 'analytics', 'marketing']}>
  <ConsentPreferencesDialog open={open} onOpenChange={setOpen} categories={categories} />
</ConsentProvider>`}
      preview={
        <ConsentProvider storageKey={DEMO_KEY} purposes={['necessary', 'analytics', 'marketing']}>
          <PrefsDemo />
        </ConsentProvider>
      }
    />
  );
}
