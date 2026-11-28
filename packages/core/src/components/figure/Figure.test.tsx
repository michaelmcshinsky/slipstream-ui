import { render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import { describe, expect, it } from 'vitest';
import { Figure } from './Figure';

describe('Figure', () => {
  it('renders children without a caption', () => {
    render(
      <Figure>
        <img src="/a.png" alt="A thing" />
      </Figure>
    );
    expect(screen.getByRole('img', { name: 'A thing' })).toBeInTheDocument();
    expect(document.querySelector('figcaption')).not.toBeInTheDocument();
  });

  it('renders caption and credit in figcaption', () => {
    render(
      <Figure caption="The practice floor" credit="Photo: Jane Doe">
        <img src="/a.png" alt="A thing" />
      </Figure>
    );
    const caption = document.querySelector('figcaption');
    expect(caption).toHaveTextContent('The practice floor');
    expect(caption).toHaveTextContent('Photo: Jane Doe');
  });

  it('applies center alignment', () => {
    render(
      <Figure caption="Centered" align="center">
        <span>media</span>
      </Figure>
    );
    expect(document.querySelector('figcaption')).toHaveClass('text-center');
  });

  it('forwards className', () => {
    const { container } = render(
      <Figure className="mb-4">
        <span>media</span>
      </Figure>
    );
    expect(container.querySelector('figure')).toHaveClass('mb-4');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <Figure caption="Caption" credit="Credit">
        <img src="/a.png" alt="Described image" />
      </Figure>
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
