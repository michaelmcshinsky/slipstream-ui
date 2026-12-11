'use client';

import { useState } from 'react';
import { Button, IconButton, SavedSearchMenu, type SavedSearch } from '@slipstream-ui/core';
import { DemoCard } from '@/components/demo-card';

const initial: SavedSearch[] = [
  { id: 's1', name: 'My open deals', description: 'Stage: proposal' },
  { id: 's2', name: 'Renewals this month', description: 'Owner: me' },
  { id: 's3', name: 'Unassigned leads' },
];

export default function Demo() {
  const [searches, setSearches] = useState(initial);
  const [applied, setApplied] = useState('Nothing applied yet');
  const [alerts, setAlerts] = useState<string[]>([]);

  return (
    <>
      <DemoCard
        title="Apply and delete"
        preview={
          <div className="flex min-h-44 flex-col items-start gap-4">
            <SavedSearchMenu
              searches={searches}
              onApply={(search) => setApplied(search.name)}
              onDelete={(search) =>
                setSearches((current) => current.filter((item) => item.id !== search.id))
              }
              renderItemAction={(search) => {
                const on = alerts.includes(search.id);
                return (
                  <IconButton
                    label={on ? `Pause alerts for ${search.name}` : `Enable alerts for ${search.name}`}
                    size="sm"
                    variant={on ? 'default' : 'ghost'}
                    onClick={() =>
                      setAlerts((current) =>
                        on ? current.filter((id) => id !== search.id) : [...current, search.id]
                      )
                    }
                  >
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className="h-3.5 w-3.5">
                      <path d="M4 6.5a4 4 0 0 1 8 0c0 3 1 4 1 4H3s1-1 1-4Z" />
                      <path d="M6.5 12.5a1.5 1.5 0 0 0 3 0" />
                    </svg>
                  </IconButton>
                );
              }}
              footer={
                <Button size="sm" variant="ghost" className="w-full" onClick={() => setApplied('Saved the current filters')}>
                  Save current search
                </Button>
              }
            />
            <p role="status" className="text-sm text-muted-foreground">
              {applied}
            </p>
          </div>
        }
        code={`<SavedSearchMenu
  searches={searches}
  onApply={applySearch}
  onDelete={deleteSearch}
  renderItemAction={(search) => <IconButton label="Toggle alerts" />}
  footer={<Button size="sm">Save current search</Button>}
/>`}
        usage={`// The page owns persistence. Applying reports the selected search and
// closes the panel; delete removes one entry but leaves the panel open so
// several can be removed in a row.`}
        types={`type SavedSearch = {
  id: string;
  name: string;
  description?: string;
};

type SavedSearchMenuProps = {
  searches: SavedSearch[];
  onApply: (search: SavedSearch) => void;
  onDelete?: (search: SavedSearch) => void;
  renderItemAction?: (search: SavedSearch) => React.ReactNode;
  footer?: React.ReactNode;
  emptyLabel?: string;
  label?: string;
  title?: string;
  deleteLabel?: string;
  className?: string;
};`}
      />
      <DemoCard
        title="Read-only list"
        preview={
          <SavedSearchMenu searches={initial} onApply={(search) => setApplied(search.name)} />
        }
        code={'<SavedSearchMenu searches={searches} onApply={applySearch} />'}
        usage={`// Omit onDelete to hide the trash controls.`}
      />
    </>
  );
}
