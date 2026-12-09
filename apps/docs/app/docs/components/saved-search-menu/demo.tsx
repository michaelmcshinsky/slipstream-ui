'use client';

import { useState } from 'react';
import { SavedSearchMenu, type SavedSearch } from '@slipstream-ui/core';
import { DemoCard } from '@/components/demo-card';

const initial: SavedSearch[] = [
  { id: 's1', name: 'My open deals', description: 'Stage: proposal' },
  { id: 's2', name: 'Renewals this month', description: 'Owner: me' },
  { id: 's3', name: 'Unassigned leads' },
];

export default function Demo() {
  const [searches, setSearches] = useState(initial);
  const [applied, setApplied] = useState('Nothing applied yet');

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
