'use client';

import * as React from 'react';
import { cn } from '../../utils/cn';
import { Button } from '../button/Button';
import { Dialog } from '../dialog/Dialog';
import { Switch } from '../switch/Switch';
import { useConsentContext } from '../consent-provider/ConsentProvider';
import type { ConsentPreferences } from '../../utils/consent';

export type ConsentCategory = {
  /** Purpose id — must match a `purposes` entry on `ConsentProvider`. */
  id: string;
  /** Human-readable category name, e.g. "Analytics". */
  label: string;
  /** Optional helper text shown under the label. */
  description?: string;
  /**
   * Always-on categories (e.g. strictly necessary cookies) render checked
   * and disabled so visitors cannot withdraw them.
   */
  required?: boolean;
};

export type ConsentPreferencesDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Categories shown as toggles; `id`s must match the provider's purposes. */
  categories: readonly ConsentCategory[];
  title?: string;
  description?: string;
  saveLabel?: React.ReactNode;
};

/**
 * Granular consent preferences dialog: one labelled `Switch` per category,
 * saved through the nearest `ConsentProvider` via `consent.set`. Required
 * categories stay on and disabled. Render it from a "Cookie settings" link
 * or the banner's manage action:
 *
 * ```tsx
 * const consent = useConsentContext();
 * const [open, setOpen] = useState(false);
 * <ConsentBanner onManage={() => setOpen(true)} {...} />
 * <ConsentPreferencesDialog open={open} onOpenChange={setOpen} categories={categories} />
 * ```
 */
export function ConsentPreferencesDialog({
  open,
  onOpenChange,
  categories,
  title = 'Cookie preferences',
  description = 'Choose which categories of cookies you allow. Necessary cookies are always on.',
  saveLabel = 'Save preferences',
}: ConsentPreferencesDialogProps) {
  const consent = useConsentContext();
  const [draft, setDraft] = React.useState<ConsentPreferences>({});

  // Re-seed the draft from the stored decision every time the dialog opens.
  React.useEffect(() => {
    if (!open) return;
    const next: ConsentPreferences = {};
    for (const category of categories) {
      next[category.id] = category.required === true || consent.preferences?.[category.id] === true;
    }
    setDraft(next);
  }, [open, categories, consent.preferences]);

  const save = () => {
    consent.set(draft);
    onOpenChange(false);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title={title}
      description={description}
      size="md"
      footer={
        <div className="flex justify-end gap-2">
          <Button type="button" variant="outline" size="sm" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button type="button" size="sm" onClick={save}>
            {saveLabel}
          </Button>
        </div>
      }
    >
      <ul className="flex flex-col divide-y divide-border">
        {categories.map((category) => {
          const checked = draft[category.id] === true;
          return (
            <li key={category.id} className="flex items-start justify-between gap-4 py-3 first:pt-0 last:pb-0">
              <div className="min-w-0">
                <p className="text-sm font-medium text-foreground" id={`consent-cat-${category.id}-label`}>
                  {category.label}
                </p>
                {category.description && (
                  <p className="mt-0.5 text-sm text-muted-foreground">{category.description}</p>
                )}
              </div>
              <Switch
                checked={checked}
                disabled={category.required === true}
                onCheckedChange={(value) => setDraft((prev) => ({ ...prev, [category.id]: value }))}
                aria-labelledby={`consent-cat-${category.id}-label`}
                className={cn(category.required === true && 'opacity-60')}
              />
            </li>
          );
        })}
      </ul>
    </Dialog>
  );
}
