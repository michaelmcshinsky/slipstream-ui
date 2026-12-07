'use client';

import { useState } from 'react';
import { CurrencyInput, FormField } from '@slipstream-ui/core';
import { DemoCard } from '@/components/demo-card';

function CurrencyDemo() {
  const [price, setPrice] = useState<number | null>(1299);
  return (
    <div className="flex max-w-sm flex-col gap-2 p-4">
      <FormField id="demo-price" label="Price" hint="Stored in minor units (cents).">
        <CurrencyInput value={price} onValueChange={setPrice} />
      </FormField>
      <p className="font-mono text-xs text-muted-foreground">
        value: {price === null ? 'null' : price}
      </p>
    </div>
  );
}

export default function Demo() {
  return (
    <DemoCard
      code={`const [price, setPrice] = useState<number | null>(null);

<CurrencyInput value={price} onValueChange={setPrice} currency="EUR" locale="de-DE" />
// price === 1299 means €12.99`}
      preview={<CurrencyDemo />}
    />
  );
}
