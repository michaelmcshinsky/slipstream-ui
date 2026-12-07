import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { describe, expect, it, vi } from 'vitest';
import { PhoneInput } from './PhoneInput';

describe('PhoneInput', () => {
  it('splits a default E.164 value into country and national parts', () => {
    render(<PhoneInput defaultValue="+14155552671" aria-label="Phone" />);
    expect(screen.getByLabelText('Phone')).toHaveValue('4155552671');
    expect(screen.getByLabelText('Country code')).toHaveValue('US');
  });

  it('emits E.164 on every national-number edit', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<PhoneInput onValueChange={onValueChange} aria-label="Phone" />);
    const input = screen.getByLabelText('Phone');
    await user.type(input, '415-555-2671');
    expect(onValueChange).toHaveBeenLastCalledWith('+14155552671');
    expect(input).toHaveValue('4155552671');
  });

  it('re-prefixes the dial code when the country changes', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<PhoneInput defaultValue="+14155552671" onValueChange={onValueChange} aria-label="Phone" />);
    await user.selectOptions(screen.getByLabelText('Country code'), 'GB');
    expect(onValueChange).toHaveBeenCalledWith('+444155552671');
    expect(screen.getByLabelText('Phone')).toHaveValue('4155552671');
  });

  it('emits an empty string when the number is cleared', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<PhoneInput defaultValue="+14155552671" onValueChange={onValueChange} aria-label="Phone" />);
    await user.clear(screen.getByLabelText('Phone'));
    expect(onValueChange).toHaveBeenLastCalledWith('');
  });

  it('stays in sync with a controlled value', () => {
    const { rerender } = render(<PhoneInput value="+442071234567" aria-label="Phone" />);
    expect(screen.getByLabelText('Phone')).toHaveValue('2071234567');
    expect(screen.getByLabelText('Country code')).toHaveValue('GB');
    rerender(<PhoneInput value="" aria-label="Phone" />);
    expect(screen.getByLabelText('Phone')).toHaveValue('');
  });

  it('renders a hidden input posting the E.164 value under name', () => {
    const { container } = render(
      <form>
        <PhoneInput name="phone" defaultValue="+14155552671" aria-label="Phone" />
      </form>
    );
    const hidden = container.querySelector('input[type="hidden"][name="phone"]');
    expect(hidden).toHaveValue('+14155552671');
  });

  it('honors a custom country list and defaultCountry', () => {
    render(
      <PhoneInput
        countries={[
          { code: 'JP', dial: '+81', label: 'Japan' },
          { code: 'US', dial: '+1', label: 'United States' },
        ]}
        defaultCountry="JP"
        aria-label="Phone"
      />
    );
    expect(screen.getByLabelText('Country code')).toHaveValue('JP');
  });

  it('has no axe violations', async () => {
    const { container } = render(<PhoneInput defaultValue="+14155552671" aria-label="Phone" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
