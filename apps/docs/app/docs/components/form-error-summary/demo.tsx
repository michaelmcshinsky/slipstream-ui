'use client';

import { useState } from 'react';
import { Button, Form, FormErrorSummary, FormField, Input, type FormErrorItem } from '@slipstream-ui/core';
import { DemoCard } from '@/components/demo-card';

function SummaryDemo() {
  const [errors, setErrors] = useState<FormErrorItem[]>([]);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget as HTMLFormElement);
    const next: FormErrorItem[] = [];
    if (!data.get('email')) next.push({ fieldId: 'demo-email', label: 'Email', message: 'Enter your email' });
    if (!data.get('name')) next.push({ fieldId: 'demo-name', label: 'Name', message: 'Enter your name' });
    setErrors(next);
  };

  return (
    <Form onSubmit={submit} className="flex max-w-md flex-col gap-4 p-4">
      <FormErrorSummary errors={errors} />
      <FormField id="demo-email" label="Email" error={errors.find((e) => e.fieldId === 'demo-email')?.message}>
        <Input name="email" type="email" />
      </FormField>
      <FormField id="demo-name" label="Name" error={errors.find((e) => e.fieldId === 'demo-name')?.message}>
        <Input name="name" />
      </FormField>
      <Button type="submit" className="self-start">Submit</Button>
    </Form>
  );
}

export default function Demo() {
  return (
    <DemoCard
      code={`const [errors, setErrors] = useState<FormErrorItem[]>([]);

<Form onSubmit={validate}>
  <FormErrorSummary errors={errors} />
  <FormField id="email" label="Email" error={msgFor('email')}>
    <Input name="email" />
  </FormField>
  <Button type="submit">Submit</Button>
</Form>`}
      preview={<SummaryDemo />}
    />
  );
}
