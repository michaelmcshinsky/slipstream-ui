export type CatalogRuntime = 'rsc-safe' | 'client';

export type CatalogItem = {
  label: string;
  href: string;
  tier?: string;
  package?: string;
  runtime?: CatalogRuntime;
  description?: string;
  keywords?: string[];
};

export type CatalogGroup = {
  title: string;
  items: CatalogItem[];
};

/**
 * Extra search terms so the catalog matches the way people describe a UI need
 * ("chat input", "delete modal", "table with filters") and not just the
 * component's exported name. Keyed by docs slug (the last href segment).
 */
export const CATALOG_KEYWORDS: Record<string, string[]> = {
  conversation: ['chat', 'chat window', 'transcript', 'messages', 'thread'],
  'prompt-input': ['chat input', 'composer', 'message box', 'send message', 'stop generation'],
  response: ['markdown', 'streaming text', 'answer'],
  'streaming-indicator': ['typing indicator', 'loading dots', 'thinking', 'streaming', 'pending'],
  'message-actions': ['feedback', 'rating', 'regenerate', 'copy message', 'thumbs'],
  'tool-call': ['agent', 'tool execution', 'function call', 'tool result'],
  reasoning: ['thinking', 'steps', 'agent reasoning', 'collapsible thinking'],
  'chain-thought': ['agent task list', 'timeline', 'task progress', 'steps'],
  confirmation: ['approval', 'human in the loop', 'agent approval', 'confirm action'],
  'inline-citation': ['citation', 'reference', 'rag', 'grounded answer'],
  sources: ['citations', 'references', 'rag', 'sources list', 'grounded answer'],
  source: ['citation', 'reference', 'rag'],
  'data-table': ['table with filters', 'sortable table', 'data grid', 'pagination', 'rows'],
  table: ['data table', 'rows', 'columns', 'grid'],
  dialog: ['modal', 'popup', 'overlay'],
  'confirm-dialog': ['delete modal', 'confirm', 'destructive action', 'are you sure'],
  drawer: ['side panel', 'sheet', 'overlay', 'filter panel'],
  toast: ['notification', 'snackbar', 'alert message'],
  toaster: ['notification', 'snackbar', 'toast container'],
  'date-picker': ['calendar', 'date', 'schedule', 'pick a day'],
  calendar: ['date', 'month', 'schedule'],
  'command-palette': ['search', 'command menu', 'shortcut', 'quick actions'],
  'select-menu': ['dropdown', 'options', 'choose', 'combobox'],
  select: ['dropdown', 'options', 'choose'],
  sidebar: ['navigation', 'nav', 'side navigation'],
  topbar: ['navigation', 'header', 'app bar'],
  navbar: ['navigation', 'header', 'menu'],
  switch: ['toggle', 'boolean setting', 'on off'],
  checkbox: ['check', 'multi select', 'boolean'],
  'checkbox-group': ['multi select', 'checkboxes', 'group'],
  'radio-group': ['single select', 'options', 'choice'],
  tabs: ['tabbed content', 'sections', 'switcher'],
  accordion: ['collapse', 'expand', 'faq', 'disclosure'],
  alert: ['banner', 'status', 'warning', 'error message'],
  badge: ['tag', 'label', 'chip', 'status'],
  button: ['action', 'cta', 'click'],
  'icon-button': ['icon action', 'toolbar button'],
  input: ['text field', 'form field', 'search box'],
  textarea: ['multiline input', 'text area', 'comment box'],
  'form-field': ['form', 'validation', 'label', 'error message'],
  spinner: ['loading', 'progress indicator', 'busy'],
  skeleton: ['loading placeholder', 'shimmer'],
  stepper: ['wizard', 'multi step', 'progress steps'],
  'form-wizard': ['multi step form', 'wizard', 'onboarding flow'],
  'area-chart': ['chart', 'graph', 'analytics', 'time series'],
  'bar-chart': ['chart', 'graph', 'analytics'],
  'line-chart': ['chart', 'graph', 'analytics', 'trend'],
  sparkline: ['chart', 'trend', 'metric'],
  'metric-card': ['kpi', 'stat', 'dashboard card'],
  'app-shell': ['layout', 'dashboard shell', 'sidebar layout'],
  'page-header': ['heading', 'title', 'page title'],
  'hero': ['landing page', 'marketing hero', 'above the fold'],
  'pricing-table': ['pricing', 'plans', 'tiers'],
  'testimonial': ['review', 'quote', 'social proof'],
  'site-header': ['navigation', 'header', 'marketing nav'],
  'site-footer': ['footer', 'links'],
  'attachment': ['file upload', 'file chip', 'upload'],
  'code-block': ['code', 'syntax highlighting', 'snippet', 'copy code'],
  'branch': ['alternative response', 'branches', 'regenerate options'],
  'suggestion': ['follow up', 'prompt suggestions', 'quick replies'],
  'suggestions': ['follow up', 'prompt suggestions', 'quick replies'],
};

/**
 * Pure catalog filtering shared by the component index and its tests.
 * All query terms must match somewhere in the card, its keywords or group title.
 */
export function filterCatalog(groups: CatalogGroup[], query: string, category: string): CatalogGroup[] {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);

  return groups
    .filter((group) => category === 'all' || group.title === category)
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => {
        if (terms.length === 0) return true;
        const haystack = [
          item.label,
          item.tier ?? '',
          item.package ?? '',
          item.description ?? '',
          (item.keywords ?? []).join(' '),
          group.title,
        ]
          .join(' ')
          .toLowerCase();
        return terms.every((term) => haystack.includes(term));
      }),
    }))
    .filter((group) => group.items.length > 0);
}

export function countCatalog(groups: CatalogGroup[]): number {
  return groups.reduce((sum, group) => sum + group.items.length, 0);
}

/** Read the catalog's q + category params from a location.search string. */
export function parseCatalogParams(
  search: string,
  groups: CatalogGroup[]
): { query: string; category: string } {
  const params = new URLSearchParams(search);
  const query = params.get('q') ?? '';
  const requested = params.get('category') ?? 'all';
  const category =
    requested === 'all' || groups.some((group) => group.title === requested) ? requested : 'all';
  return { query, category };
}

/** Serialize catalog state back into a query string (empty when at defaults). */
export function buildCatalogSearch(query: string, category: string): string {
  const params = new URLSearchParams();
  const trimmed = query.trim();
  if (trimmed) params.set('q', trimmed);
  if (category && category !== 'all') params.set('category', category);
  const value = params.toString();
  return value ? `?${value}` : '';
}

/** Display helper for the package badge on a catalog card. */
export function packageLabel(pkg: string | undefined): string | undefined {
  if (!pkg) return undefined;
  if (pkg === '@slipstream-ui/ai') return 'AI';
  if (pkg === '@slipstream-ui/core') return 'Core';
  return pkg.replace('@slipstream-ui/', '');
}

/** Display helper for the React Server Component compatibility badge. */
export function runtimeLabel(runtime: CatalogRuntime | undefined): string | undefined {
  if (runtime === 'rsc-safe') return 'RSC-safe';
  if (runtime === 'client') return 'Client';
  return undefined;
}

export const EMPTY_SEARCH_SUGGESTIONS = ['table', 'dialog', 'streaming', 'agent', 'chat input'];
