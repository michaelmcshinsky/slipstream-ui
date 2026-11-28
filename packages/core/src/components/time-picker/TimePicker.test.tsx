import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { describe, expect, it, vi } from 'vitest';
import { TimePicker } from './TimePicker';

describe('TimePicker', () => {
  it('renders a time input and reports changes', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<TimePicker aria-label="Starts at" onValueChange={onValueChange} />);
    const input = screen.getByLabelText('Starts at');
    expect(input).toHaveAttribute('type', 'time');
    await user.type(input, '09:30');
    expect(onValueChange).toHaveBeenCalled();
  });

  it('clears the value', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<TimePicker aria-label="Ends" clearable defaultValue="17:00" onValueChange={onValueChange} />);
    await user.click(screen.getByRole('button', { name: 'Clear time' }));
    expect(onValueChange).toHaveBeenCalledWith('');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<TimePicker aria-label="Time" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('localized labels', () => {
  it('uses the clear label override', () => {
    render(<TimePicker aria-label="Heure" clearable defaultValue="17:00" clearLabel="Effacer l'heure" />);
    expect(screen.getByRole('button', { name: "Effacer l'heure" })).toBeInTheDocument();
  });
});

describe('12h format', () => {
  it('renders a trigger showing the formatted time', () => {
    render(<TimePicker aria-label="Starts at" format="12h" defaultValue="21:30" />);
    expect(screen.getByRole('button', { name: 'Starts at' })).toHaveTextContent('9:30 PM');
  });

  it('shows the placeholder when empty', () => {
    render(<TimePicker aria-label="Starts at" format="12h" />);
    expect(screen.getByRole('button', { name: 'Starts at' })).toHaveTextContent('Pick a time');
  });

  it('commits HH:MM when the period changes', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<TimePicker aria-label="Starts at" format="12h" defaultValue="09:30" onValueChange={onValueChange} />);
    await user.click(screen.getByRole('button', { name: 'Starts at' }));
    await user.selectOptions(screen.getByLabelText('AM or PM'), 'PM');
    expect(onValueChange).toHaveBeenCalledWith('21:30');
  });

  it('commits HH:MM when the hour changes', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<TimePicker aria-label="Starts at" format="12h" defaultValue="09:30" onValueChange={onValueChange} />);
    await user.click(screen.getByRole('button', { name: 'Starts at' }));
    await user.selectOptions(screen.getByLabelText('Hour'), '5');
    expect(onValueChange).toHaveBeenCalledWith('05:30');
  });

  it('limits minute options by minuteStep', async () => {
    const user = userEvent.setup();
    render(<TimePicker aria-label="Starts at" format="12h" defaultValue="09:30" minuteStep={15} />);
    await user.click(screen.getByRole('button', { name: 'Starts at' }));
    const minute = screen.getByLabelText('Minute') as HTMLSelectElement;
    const values = Array.from(minute.options).map((o) => o.value);
    expect(values).toEqual(['0', '15', '30', '45']);
  });

  it('disables out-of-range hours under min/max', async () => {
    const user = userEvent.setup();
    render(
      <TimePicker aria-label="Starts at" format="12h" min="13:00" max="17:00" defaultValue="14:00" />
    );
    await user.click(screen.getByRole('button', { name: 'Starts at' }));
    const hour = screen.getByLabelText('Hour') as HTMLSelectElement;
    // Draft period is PM (14:00): 9 PM–12 PM? No — hours map 1–12 onto
    // 13:00–23:59. 9 PM (21:00) and 12 PM (12:00) are out of range;
    // 5 PM (17:00, minute 0 only) is the last enabled hour.
    expect(hour.options[8]).toBeDisabled(); // value "9" -> 21:00
    expect(hour.options[11]).toBeDisabled(); // value "12" -> 12:00
    expect(hour.options[4]).not.toBeDisabled(); // value "5" -> 17:00
    expect(hour.options[5]).toBeDisabled(); // value "6" -> 18:00
  });

  it('clears the value in 12h mode', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<TimePicker aria-label="Ends" format="12h" clearable defaultValue="17:00" onValueChange={onValueChange} />);
    await user.click(screen.getByRole('button', { name: 'Clear time' }));
    expect(onValueChange).toHaveBeenCalledWith('');
  });

  it('renders a hidden input for native forms', () => {
    const { container } = render(
      <TimePicker aria-label="Starts at" format="12h" name="starts_at" defaultValue="21:30" />
    );
    const hidden = container.querySelector('input[type="hidden"]');
    expect(hidden).toHaveAttribute('name', 'starts_at');
    expect(hidden).toHaveValue('21:30');
  });

  it('has no accessibility violations in 12h mode', async () => {
    const { container } = render(<TimePicker aria-label="Time" format="12h" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
