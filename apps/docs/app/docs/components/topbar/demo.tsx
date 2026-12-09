'use client';

import { Breadcrumb, Button, Input, Topbar } from '@slipstream-ui/core';
import { DemoCard } from '@/components/demo-card';

export default function Demo() {
  return (
    <>
      <DemoCard
        title="Dashboard chrome"
        preview={
          <div className="w-full overflow-hidden rounded-lg border border-border">
            <Topbar
              leading={
                <Button variant="outline" size="sm">
                  Menu
                </Button>
              }
              breadcrumbs={
                <Breadcrumb
                  items={[
                    { label: 'Projects', href: '/projects' },
                    { label: 'Atlas' },
                  ]}
                />
              }
              search={<Input aria-label="Search workspace" placeholder="Search workspace" className="sm:max-w-xs" />}
              actions={
                <Button size="sm">Invite</Button>
              }
              user={<span className="rounded-full bg-muted px-2 py-1 text-sm font-medium">AL</span>}
            />
          </div>
        }
        code={`<Topbar
  leading={<Button variant="outline" size="sm">Menu</Button>}
  breadcrumbs={
    <Breadcrumb
      items={[
        { label: 'Projects', href: '/projects' },
        { label: 'Atlas' },
      ]}
    />
  }
  search={<Input aria-label="Search workspace" placeholder="Search workspace" />}
  actions={<Button size="sm">Invite</Button>}
  user={<UserMenu name="Ada Lovelace" email="ada@example.com" />}
/>`}
        usage={`// Topbar is layout only. It owns the five regions and their
// responsive order; routing, search state and identity stay in the page.
// Place it in AppShell's header slot or at the top of a custom shell.`}
        types={`type TopbarProps = React.HTMLAttributes<HTMLDivElement> & {
  leading?: React.ReactNode;
  breadcrumbs?: React.ReactNode;
  search?: React.ReactNode;
  actions?: React.ReactNode;
  user?: React.ReactNode;
  bordered?: boolean;
  sticky?: boolean;
  label?: string;
};`}
      />
      <DemoCard
        title="Search-first mobile layout"
        preview={
          <div className="w-full overflow-hidden rounded-lg border border-border">
            <Topbar
              breadcrumbs={
                <Breadcrumb items={[{ label: 'Workspace', href: '/' }, { label: 'Atlas' }]} />
              }
              search={<Input aria-label="Search" placeholder="Search" />}
              actions={<Button variant="outline" size="sm">Filter</Button>}
              user={<span className="rounded-full bg-muted px-2 py-1 text-sm font-medium">RC</span>}
            />
          </div>
        }
        code={`<Topbar
  breadcrumbs={<Breadcrumb items={trail} />}
  search={<Input aria-label="Search" placeholder="Search" />}
  actions={<Button variant="outline" size="sm">Filter</Button>}
  user={<UserMenu name="Riley Chen" />}
/>`}
        usage={`// Resize to below 640px: search moves to a full-width second row,
// actions and identity stay on the first line, and the breadcrumb trail
// hides below 768px so nothing is squeezed under a 24px target.`}
      />
    </>
  );
}
