'use client';

import { useState } from 'react';
import { FormField, PhoneInput } from '@slipstream-ui/core';
import { DemoCard } from '@/components/demo-card';

function PhoneDemo() {
  const [phone, setPhone] = useState('+14155552671');
  return (
    <div className="flex max-w-sm flex-col gap-2 p-4">
      <FormField id="demo-phone" label="Phone" hint="Stored as E.164.">
        <PhoneInput value={phone} onValueChange={setPhone} />
      </FormField>
      <p className="font-mono text-xs text-muted-foreground">value: {phone || '(empty)'}</p>
    </div>
  );
}

export default function Demo() {
  return (
    <DemoCard
      code={`const [phone, setPhone] = useState('');

<PhoneInput value={phone} onValueChange={setPhone} />
// phone === '+14155552671' — always E.164`}
      preview={<PhoneDemo />}
    />
  );
}
