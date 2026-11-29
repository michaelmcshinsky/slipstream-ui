import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from 'jest-axe';
import { JsonLd } from './JsonLd';

describe('JsonLd', () => {
  it('renders a JSON-LD script tag with serialized data', () => {
    const { container } = render(
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', name: 'FAQ' }} />
    );
    const script = container.querySelector('script[type="application/ld+json"]');
    expect(script).not.toBeNull();
    expect(JSON.parse(script!.innerHTML)['@type']).toBe('FAQPage');
  });

  it('accepts an array of schema objects', () => {
    const { container } = render(
      <JsonLd data={[{ '@type': 'Organization' }, { '@type': 'WebSite' }]} />
    );
    const script = container.querySelector('script[type="application/ld+json"]');
    expect(JSON.parse(script!.innerHTML)).toHaveLength(2);
  });

  it('escapes < inside string values', () => {
    const { container } = render(
      <JsonLd data={{ '@type': 'Thing', name: '</script><b>hi</b>' }} />
    );
    const script = container.querySelector('script[type="application/ld+json"]');
    expect(script!.innerHTML).not.toContain('</script><b>');
  });

  it('has no axe violations', async () => {
    const { container } = render(<JsonLd data={{ '@type': 'WebSite', name: 'x' }} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
