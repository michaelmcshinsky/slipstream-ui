import { render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import { describe, expect, it } from 'vitest';
import { AnnouncementBar } from '../components/announcement-bar/AnnouncementBar';
import { PricingTable } from '../components/pricing-table/PricingTable';
import { TagFilter } from '../components/tag-filter/TagFilter';

describe('RTL rendering', () => {
  it('renders marketing surfaces under dir="rtl" with accessible labels', async () => {
    const { container } = render(
      <div dir="rtl" lang="ar">
        <AnnouncementBar
          message="إصدار جديد متاح"
          label="إعلان"
          dismissLabel="إغلاق الإعلان"
        />
        <TagFilter
          options={[
            { key: 'design', label: 'تصميم', count: 4 },
            { key: 'code', label: 'برمجة', count: 2 },
          ]}
          label="تصفية حسب الوسم"
          clearLabel="مسح الكل"
          defaultValue={['design']}
        />
        <PricingTable
          tiers={[
            {
              name: 'أساسي',
              monthlyPrice: '٠',
              features: ['مساحة عمل واحدة'],
            },
          ]}
          billingLabel="فترة الفوترة"
          monthlyLabel="شهري"
          annualLabel="سنوي"
        />
      </div>
    );

    expect(screen.getByRole('region', { name: 'إعلان' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'إغلاق الإعلان' })).toBeInTheDocument();
    expect(screen.getByRole('group', { name: 'تصفية حسب الوسم' })).toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();
  });
});
