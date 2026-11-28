'use client';

import { FormField, TimePicker } from '@slipstream-ui/core';
import { DemoCard } from '@/components/demo-card';

export default function Demo() {
  return (
    <>
      <DemoCard
        title="Class time"
        preview={
          <div className="w-full max-w-sm">
            <FormField id="tp-start" label="Starts at" hint="24-hour, HH:MM">
              <TimePicker clearable defaultValue="18:30" />
            </FormField>
          </div>
        }
        code={`<FormField id="start" label="Starts at">
  <TimePicker value={start} onValueChange={setStart} clearable />
</FormField>`}
        usage={`// State stays "HH:MM"; format for display with Intl.DateTimeFormat.
// Pair with DatePicker for scheduling UIs.
// format="24h" (default) renders native input[type=time]: the browser/OS
// controls the picker UI and 12h vs 24h display follows the user's locale —
// don't parse the visible text, only the emitted "HH:MM" value.`}
        types={`type TimePickerProps = Omit<InputProps, 'type' | 'value' | 'defaultValue'> & {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  clearable?: boolean;
  clearLabel?: string;
  format?: '24h' | '12h';
  minuteStep?: number;
  min?: string;
  max?: string;
  placeholder?: string;
};`}
      />
      <DemoCard
        title="Doors open — 12-hour panel"
        preview={
          <div className="w-full max-w-sm">
            <FormField id="tp-doors" label="Doors open" hint="12-hour panel, 15-minute steps">
              <TimePicker format="12h" minuteStep={15} min="17:00" max="23:30" defaultValue="19:00" clearable />
            </FormField>
          </div>
        }
        code={`<TimePicker
  aria-label="Doors open"
  format="12h"
  minuteStep={15}
  min="17:00"
  max="23:30"
  value={doors}
  onValueChange={setDoors}
  clearable
/>`}
        usage={`// format="12h" swaps the native input for a button trigger that opens
// a Popover of Hour / Minute / AM-PM selects — input[type=time] cannot
// render AM/PM portably. The emitted contract is unchanged: still "HH:MM".
// minuteStep drives the minute options (and the native input's step attr
// in 24h mode); min/max disable out-of-range hours and periods.`}
      />
    </>
  );
}
