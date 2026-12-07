import { render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import { describe, expect, it } from 'vitest';
import { FormErrorSummary } from './FormErrorSummary';

describe('FormErrorSummary', () => {
  it('renders nothing when there are no errors', () => {
    const { container } = render(<FormErrorSummary errors={[]} />);
    expect(container).toBeEmptyDOMElement();
  });

  it('lists each error as a link to its field', () => {
    render(
      <FormErrorSummary
        errors={[
          { fieldId: 'email', label: 'Email', message: 'Enter a valid email' },
          { fieldId: 'phone', label: 'Phone', message: 'Required' },
        ]}
      />
    );
    const email = screen.getByRole('link', { name: 'Email' });
    expect(email).toHaveAttribute('href', '#email');
    expect(screen.getByText(/Enter a valid email/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Phone' })).toHaveAttribute('href', '#phone');
  });

  it('renders role=alert and receives focus on mount', () => {
    render(
      <FormErrorSummary errors={[{ fieldId: 'a', label: 'A', message: 'bad' }]} />
    );
    const alert = screen.getByRole('alert');
    expect(alert).toHaveTextContent('There is a problem');
    expect(alert).toHaveFocus();
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <FormErrorSummary errors={[{ fieldId: 'email', label: 'Email', message: 'Required' }]} />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
