import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { describe, expect, it, vi } from 'vitest';
import { CurrencyInput } from './CurrencyInput';

describe('CurrencyInput', () => {
  it('formats a default minor-unit value with the currency style', () => {
    render(<CurrencyInput defaultValue={1299} aria-label="Price" />);
    expect(screen.getByLabelText('Price')).toHaveValue('$12.99');
  });

  it('emits minor units while typing', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<CurrencyInput onValueChange={onValueChange} aria-label="Price" />);
    const input = screen.getByLabelText('Price');
    await user.click(input);
    await user.type(input, '19.99');
    expect(onValueChange).toHaveBeenLastCalledWith(1999);
  });

  it('reformats to currency style on blur', async () => {
    const user = userEvent.setup();
    render(<CurrencyInput defaultValue={1299} aria-label="Price" />);
    const input = screen.getByLabelText('Price');
    await user.click(input);
    await user.clear(input);
    await user.type(input, '5');
    await user.tab();
    expect(input).toHaveValue('$5.00');
  });

  it('emits null when cleared', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<CurrencyInput defaultValue={1299} onValueChange={onValueChange} aria-label="Price" />);
    const input = screen.getByLabelText('Price');
    await user.click(input);
    await user.clear(input);
    expect(onValueChange).toHaveBeenLastCalledWith(null);
  });

  it('honors the decimals override for zero-decimal currencies', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <CurrencyInput currency="JPY" decimals={0} onValueChange={onValueChange} aria-label="Price" />
    );
    const input = screen.getByLabelText('Price');
    await user.click(input);
    await user.type(input, '1200');
    expect(onValueChange).toHaveBeenLastCalledWith(1200);
    await user.tab();
    expect(input).toHaveValue('¥1,200');
  });

  it('stays in sync with a controlled value', () => {
    const { rerender } = render(<CurrencyInput value={500} aria-label="Price" />);
    expect(screen.getByLabelText('Price')).toHaveValue('$5.00');
    rerender(<CurrencyInput value={null} aria-label="Price" />);
    expect(screen.getByLabelText('Price')).toHaveValue('');
  });

  it('renders a hidden input posting the minor-unit amount under name', () => {
    const { container } = render(
      <form>
        <CurrencyInput name="price" defaultValue={1299} aria-label="Price" />
      </form>
    );
    expect(container.querySelector('input[type="hidden"][name="price"]')).toHaveValue('1299');
  });

  it('has no axe violations', async () => {
    const { container } = render(<CurrencyInput defaultValue={1299} aria-label="Price" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
