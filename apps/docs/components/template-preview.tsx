'use client';

import { TemplateSections } from '@slipstream-ui/templates';
import type { PageContent } from '@slipstream-ui/templates';
import { neutralizeTemplateHrefs } from '@/lib/template-links';

export function TemplatePreview({ content }: { content: PageContent }) {
  if (content.template === 'trends') {
    return (
      <div className="rounded-xl border border-border bg-muted/40 p-6 text-sm text-muted-foreground">
        Dashboard templates render inside <code>AppShell</code> with their own sidebar and main
        landmark, so they are previewed in the reference app instead of being nested inside this
        docs page. The sample content still appears in the JSON below.
      </div>
    );
  }

  const preview = neutralizeTemplateHrefs({ ...content, chrome: undefined });
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-background">
      <TemplateSections content={preview} />
    </div>
  );
}
