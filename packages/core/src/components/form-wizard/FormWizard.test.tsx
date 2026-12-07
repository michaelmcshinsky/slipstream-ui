import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { describe, expect, it, vi } from 'vitest';
import { FormWizard, type FormWizardStep } from './FormWizard';

const steps: FormWizardStep[] = [
  { id: 'one', label: 'Account', content: <input aria-label="email" /> },
  { id: 'two', label: 'Profile', content: <input aria-label="bio" defaultValue="keep me" /> },
  { id: 'three', label: 'Review', content: <p>Review</p> },
];

describe('FormWizard', () => {
  it('renders the first step with progress and hides the rest', () => {
    render(<FormWizard steps={steps} />);
    expect(screen.getByLabelText('email')).toBeVisible();
    expect(screen.getByLabelText('bio')).not.toBeVisible();
    expect(screen.getByRole('button', { name: 'Next' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Back' })).toBeDisabled();
  });

  it('advances on Next and returns on Back', async () => {
    const user = userEvent.setup();
    const onStepChange = vi.fn();
    render(<FormWizard steps={steps} onStepChange={onStepChange} />);
    await user.click(screen.getByRole('button', { name: 'Next' }));
    expect(screen.getByLabelText('bio')).toBeVisible();
    expect(onStepChange).toHaveBeenCalledWith(1);
    await user.click(screen.getByRole('button', { name: 'Back' }));
    expect(screen.getByLabelText('email')).toBeVisible();
    expect(onStepChange).toHaveBeenLastCalledWith(0);
  });

  it('preserves uncontrolled field values across steps', async () => {
    const user = userEvent.setup();
    render(<FormWizard steps={steps} />);
    await user.click(screen.getByRole('button', { name: 'Next' }));
    await user.type(screen.getByLabelText('bio'), 'x');
    await user.click(screen.getByRole('button', { name: 'Next' }));
    await user.click(screen.getByRole('button', { name: 'Back' }));
    expect(screen.getByLabelText('bio')).toHaveValue('keep mex');
  });

  it('blocks advancement when validateStep returns false', async () => {
    const user = userEvent.setup();
    const validateStep = vi.fn(() => false);
    render(<FormWizard steps={steps} validateStep={validateStep} />);
    await user.click(screen.getByRole('button', { name: 'Next' }));
    expect(validateStep).toHaveBeenCalledWith(0);
    expect(screen.getByLabelText('email')).toBeVisible();
  });

  it('fires onComplete instead of advancing past the last step', async () => {
    const user = userEvent.setup();
    const onComplete = vi.fn();
    function Jump() {
      const [current, setCurrent] = useState(2);
      return <FormWizard steps={steps} current={current} onStepChange={setCurrent} onComplete={onComplete} />;
    }
    render(<Jump />);
    await user.click(screen.getByRole('button', { name: 'Finish' }));
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it('only allows jumping back to visited steps', async () => {
    const user = userEvent.setup();
    render(<FormWizard steps={steps} />);
    await user.click(screen.getByRole('button', { name: 'Next' }));
    // Step 0 is visited → clickable; step 2 is not → ignored.
    const stepButtons = screen.getAllByRole('button');
    const step0 = stepButtons.find((b) => b.textContent?.includes('Account'));
    const step2 = stepButtons.find((b) => b.textContent?.includes('Review'));
    expect(step0).toBeDefined();
    if (step2) await user.click(step2);
    expect(screen.getByLabelText('bio')).toBeVisible();
    if (step0) await user.click(step0);
    expect(screen.getByLabelText('email')).toBeVisible();
  });

  it('supports controlled current and busy state', async () => {
    const user = userEvent.setup();
    const onStepChange = vi.fn();
    render(<FormWizard steps={steps} current={0} onStepChange={onStepChange} busy />);
    await user.click(screen.getByRole('button', { name: 'Next' }));
    expect(onStepChange).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'Next' })).toBeDisabled();
  });

  it('has no axe violations', async () => {
    const { container } = render(<FormWizard steps={steps} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
