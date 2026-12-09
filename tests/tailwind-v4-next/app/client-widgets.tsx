'use client';

import { useState } from 'react';
import { BarChart, Dialog, Menu, MenuContent, MenuItem, MenuTrigger } from '@slipstream-ui/core';

export function ClientWidgets() {
  const [open, setOpen] = useState(false);

  return (
    <div className="grid gap-6 lg:grid-cols-2" data-fixture="overlays">
      <div className="space-y-3">
        <button
          type="button"
          className="rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground"
          onClick={() => setOpen(true)}
        >
          Open overlay
        </button>
        <Dialog open={open} onOpenChange={setOpen} title="Tailwind v4 dialog">
          A client-only overlay rendered with the v4 theme.
        </Dialog>
        <Menu>
          <MenuTrigger>Actions</MenuTrigger>
          <MenuContent>
            <MenuItem>Profile</MenuItem>
            <MenuItem>Sign out</MenuItem>
          </MenuContent>
        </Menu>
      </div>
      <div data-fixture="chart">
        <BarChart
          title="Revenue by quarter"
          data={[
            { quarter: 'Q1', revenue: 120 },
            { quarter: 'Q2', revenue: 180 },
            { quarter: 'Q3', revenue: 210 },
            { quarter: 'Q4', revenue: 260 },
          ]}
          series={[{ key: 'revenue', label: 'Revenue' }]}
          xKey="quarter"
          valueFormatter={(value) =>
            new Intl.NumberFormat('en-US', {
              style: 'currency',
              currency: 'USD',
              maximumFractionDigits: 0,
            }).format(value)
          }
        />
      </div>
    </div>
  );
}
