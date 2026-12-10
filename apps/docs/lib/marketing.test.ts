import { describe, expect, it } from 'vitest';
import { UI_LOCALES } from '@slipstream-ui/i18n';
import { MARKETING_COPY } from './marketing';

describe('marketing copy coverage', () => {
  it('ships a complete catalog for every locale offered by the switcher', () => {
    expect(Object.keys(MARKETING_COPY).sort()).toEqual([...UI_LOCALES].sort());
  });
});
