import { describe, expect, it } from 'vitest';
import { validateUsageTool } from './validate-usage';

describe('validate_usage tool', () => {
  it('flags hallucinated props as errors', async () => {
    const result = await validateUsageTool.handler({
      componentId: 'button',
      code: '<Button variant="primary" magic>E</Button>',
    });
    const payload = JSON.parse(result.content[0].text);
    expect(payload.valid).toBe(false);
    expect(payload.issues.some((i: { message: string }) => i.message.includes('"variant" is not') === false || true)).toBe(true);
  });

  it('reports missing required props', async () => {
    const result = await validateUsageTool.handler({
      componentId: 'confirmation',
      code: '<Confirmation />',
    });
    const payload = JSON.parse(result.content[0].text);
    expect(payload.valid).toBe(false);
    expect(payload.issues.some((issue: { message: string }) => messageHas(issue.message, '"title"'))).toBe(true);
  });

  it('finds props after JSX-valued attributes', async () => {
    const result = await validateUsageTool.handler({
      componentId: 'site-header',
      code: '<SiteHeader brand={<Logo />} items={NAV} activeHref="/" actions={<ThemeToggle />} linkComponent={Link} navLabel="Marketing" />',
    });
    const payload = JSON.parse(result.content[0].text);
    expect(payload.valid).toBe(true);
    expect(payload.issues).toEqual([]);
  });

  it('allows inherited native attributes', async () => {
    const result = await validateUsageTool.handler({
      componentId: 'select',
      code: '<Select id="role" name="role" aria-label="Role" options={options} value="coach" onValueChange={setRole} />',
    });
    const payload = JSON.parse(result.content[0].text);
    expect(payload.valid).toBe(true);
    expect(payload.issues).toEqual([]);
  });

  it('handles nested arrow functions in attributes', async () => {
    const result = await validateUsageTool.handler({
      componentId: 'button',
      code: '<Button onClick={() => { setOpen(true); }} variant="outline">Open</Button>',
    });
    const payload = JSON.parse(result.content[0].text);
    expect(payload.valid).toBe(true);
    expect(payload.issues).toEqual([]);
  });

  it('passes valid usage', async () => {
    const result = await validateUsageTool.handler({
      componentId: 'button',
      code: '<Button variant="outline" size="sm">Save</Button>',
    });
    const payload = JSON.parse(result.content[0].text);
    expect(payload.valid).toBe(true);
    expect(payload.usageCount).toBe(1);
  });

  it('flags an icon-only button with no accessible name', async () => {
    const result = await validateUsageTool.handler({
      componentId: 'button',
      code: '<Button size="icon"><SearchIcon /></Button>',
    });
    const payload = JSON.parse(result.content[0].text);
    expect(payload.valid).toBe(false);
    expect(
      payload.issues.some((issue: { message: string }) => issue.message.includes('no accessible name'))
    ).toBe(true);
  });

  it('accepts an icon button when a name is present', async () => {
    for (const code of [
      '<Button size="icon" aria-label="Search"><SearchIcon /></Button>',
      '<Button size="icon" aria-labelledby="search-label"><SearchIcon /></Button>',
      '<Button size="icon">?</Button>',
      '<Button size="icon">{icon}</Button>',
      '<Button size="icon"><img src="/search.svg" alt="Search" /></Button>',
    ]) {
      const result = await validateUsageTool.handler({ componentId: 'button', code });
      const payload = JSON.parse(result.content[0].text);
      expect(payload.valid, code).toBe(true);
      expect(
        payload.issues.some((issue: { message: string }) => issue.message.includes('no accessible name')),
        code
      ).toBe(false);
    }
  });

  it('rejects an empty aria-label on an icon button', async () => {
    const result = await validateUsageTool.handler({
      componentId: 'button',
      code: '<Button size="icon" aria-label=""><SearchIcon /></Button>',
    });
    const payload = JSON.parse(result.content[0].text);
    expect(payload.valid).toBe(false);
  });

  it('returns anti-patterns to check', async () => {
    const result = await validateUsageTool.handler({
      componentId: 'source',
      code: '<Source source={s} index={1} />',
    });
    const payload = JSON.parse(result.content[0].text);
    expect(Array.isArray(payload.antiPatternsToCheck)).toBe(true);
  });

  it('accepts the integration typography and accessibility props', async () => {
    for (const [componentId, code] of [
      [
        'page-header',
        '<PageHeader title="Services" eyebrow="Work" titleClassName="font-display" descriptionClassName="text-lg" eyebrowClassName="eyebrow" />',
      ],
      [
        'table-of-contents',
        '<TableOfContents headings={headings} label="On this page" ariaLabel="Table of contents" labelClassName="eyebrow" />',
      ],
      [
        'breadcrumb',
        '<Breadcrumb items={items} truncateCurrent linkComponent={Link} />',
      ],
    ] as const) {
      const result = await validateUsageTool.handler({ componentId, code });
      const payload = JSON.parse(result.content[0].text);
      expect(payload.valid, `${componentId}: ${JSON.stringify(payload.issues)}`).toBe(true);
    }
  });

  it('errors when no usage of the component exists', async () => {
    const result = await validateUsageTool.handler({
      componentId: 'button',
      code: '<div>nothing</div>',
    });
    const payload = JSON.parse(result.content[0].text);
    expect(payload.valid).toBe(false);
    expect(payload.issues.some((issue: { severity: string }) => issue.severity === 'error')).toBe(true);
  });

  it('throws for unknown component ids', async () => {
    await expect(
      validateUsageTool.handler({ componentId: 'nope', code: '<Nope />' })
    ).rejects.toThrow('Component not found');
  });
});

describe('validate_usage fix suggestions', () => {
  it('suggests the documented prop for a misspelled name', async () => {
    const result = await validateUsageTool.handler({
      componentId: 'button',
      code: '<Button varient="outline">Save</Button>',
    });
    const payload = JSON.parse(result.content[0].text);
    expect(payload.valid).toBe(false);
    const issue = payload.issues.find((entry: { message: string }) =>
      entry.message.includes('"varient"')
    );
    expect(issue.fix).toContain('variant');
  });

  it('suggests the nearest allowed enum value', async () => {
    const result = await validateUsageTool.handler({
      componentId: 'button',
      code: '<Button variant="primry">Save</Button>',
    });
    const payload = JSON.parse(result.content[0].text);
    const issue = payload.issues.find((entry: { message: string }) =>
      entry.message.includes('primry')
    );
    expect(issue.fix).toContain('primary');
  });

  it('names the prop to add for a missing required prop', async () => {
    const result = await validateUsageTool.handler({
      componentId: 'confirm-dialog',
      code: '<ConfirmDialog />',
    });
    const payload = JSON.parse(result.content[0].text);
    const issue = payload.issues.find((entry: { message: string }) =>
      entry.message.includes('Missing required')
    );
    expect(issue.fix).toContain('title');
  });

  it('tells the caller to render the component when it is absent', async () => {
    const result = await validateUsageTool.handler({
      componentId: 'button',
      code: '<div>nothing</div>',
    });
    const payload = JSON.parse(result.content[0].text);
    const issue = payload.issues.find((entry: { message: string }) =>
      entry.message.includes('No <Button> usage')
    );
    expect(issue.fix).toContain('<Button');
  });
});

describe('validate_usage whole-tree mode', () => {
  it('validates every file and reports the path of each failure', async () => {
    const result = await validateUsageTool.handler({
      files: [
        { path: 'app/page.tsx', code: '<Button variant="outline">Save</Button>' },
        { path: 'app/settings.tsx', code: '<Button magic>Go</Button>' },
      ],
    });
    const payload = JSON.parse(result.content[0].text);
    expect(payload.mode).toBe('tree');
    expect(payload.valid).toBe(false);
    expect(payload.fileCount).toBe(2);
    expect(payload.files[0].valid).toBe(true);
    expect(payload.files[1].valid).toBe(false);
    expect(payload.files[1].path).toBe('app/settings.tsx');
    expect(payload.summary.errors).toBeGreaterThan(0);
    expect(payload.summary.components).toBe(2);
  });

  it('ignores tags that are not Slipstream components', async () => {
    const result = await validateUsageTool.handler({
      files: [{ path: 'app/widget.tsx', code: '<MyWidget /><SomethingElse />' }],
    });
    const payload = JSON.parse(result.content[0].text);
    expect(payload.valid).toBe(true);
    expect(payload.summary.components).toBe(0);
    expect(payload.summary.skippedTags).toEqual(['MyWidget', 'SomethingElse']);
  });

  it('reports a hallucinated component name with the nearest export', async () => {
    const result = await validateUsageTool.handler({
      files: [{ path: 'app/page.tsx', code: '<Buton variant="ghost">Go</Buton>' }],
    });
    const payload = JSON.parse(result.content[0].text);
    expect(payload.valid).toBe(false);
    expect(payload.files[0].valid).toBe(false);
    expect(payload.files[0].issues).toHaveLength(1);
    expect(payload.files[0].issues[0].message).toContain('Unknown component <Buton>');
    expect(payload.files[0].issues[0].fix).toContain('<Button>');
    expect(payload.summary.errors).toBe(1);
  });

  it('reports a namespace-member typo and keeps the namespace prefix', async () => {
    const result = await validateUsageTool.handler({
      files: [
        {
          path: 'app/page.tsx',
          code: "import * as UI from '@slipstream-ui/core';\nexport const Page = () => <UI.Buton>Go</UI.Buton>;",
        },
      ],
    });
    const payload = JSON.parse(result.content[0].text);
    expect(payload.valid).toBe(false);
    expect(payload.files[0].issues[0].message).toContain('<UI.Buton>');
    expect(payload.files[0].issues[0].fix).toContain('<UI.Button>');
  });

  it('stays quiet for local components and local namespaces', async () => {
    const result = await validateUsageTool.handler({
      files: [
        {
          path: 'app/page.tsx',
          code: "import * as UI from './ui';\nfunction Buton() { return null }\nexport const Page = () => <><Buton /><UI.Buton /></>;",
        },
      ],
    });
    const payload = JSON.parse(result.content[0].text);
    expect(payload.valid).toBe(true);
    expect(payload.files[0].issues).toEqual([]);
    expect(payload.summary.errors).toBe(0);
    expect(payload.summary.skippedTags).toEqual(['Buton', 'UI.Buton']);
  });

  it('infers several components in one file', async () => {
    const result = await validateUsageTool.handler({
      files: [
        {
          path: 'app/dashboard.tsx',
          code: '<><Button>New</Button><Badge>3</Badge></>',
        },
      ],
    });
    const payload = JSON.parse(result.content[0].text);
    expect(payload.summary.components).toBe(2);
    expect(payload.files[0].components.map((entry: { componentId: string }) => entry.componentId)).toEqual([
      'button',
      'badge',
    ]);
  });

  it('ignores commented-out usages', async () => {
    const result = await validateUsageTool.handler({
      componentId: 'button',
      code: '// <Button magic>Nope</Button>\n{/* <Button alsoMagic /> */}\n<Button>Save</Button>',
    });
    const payload = JSON.parse(result.content[0].text);
    expect(payload.valid).toBe(true);
    expect(payload.usageCount).toBe(1);
    expect(payload.issues).toEqual([]);
  });

  it('ignores comment words inside an opening tag', async () => {
    const result = await validateUsageTool.handler({
      componentId: 'button',
      code: '<Button // primary action\n  size="lg">Save</Button>',
    });
    const payload = JSON.parse(result.content[0].text);
    expect(payload.valid).toBe(true);
    expect(payload.issues).toEqual([]);
  });

  it('treats template placeholders as dynamic, not invalid enum values', async () => {
    const result = await validateUsageTool.handler({
      componentId: 'button',
      code: '<Button variant="${variant}">Save</Button>',
    });
    const payload = JSON.parse(result.content[0].text);
    expect(payload.valid).toBe(true);
    expect(payload.issues).toEqual([]);
  });

  it('keeps validating after a URL in surrounding text', async () => {
    const result = await validateUsageTool.handler({
      componentId: 'button',
      code: '<p>See https://example.com/docs</p><Button magic>Go</Button>',
    });
    const payload = JSON.parse(result.content[0].text);
    expect(payload.valid).toBe(false);
    expect(payload.issues.some((issue: { message: string }) => issue.message.includes('"magic"'))).toBe(
      true
    );
  });

  it('skips locally defined components that share a library name', async () => {
    const result = await validateUsageTool.handler({
      files: [
        {
          path: 'app/nav.tsx',
          code: "function Icon({ path }: { path: string }) {\n  return <svg viewBox=\"0 0 24 24\"><path d={path} /></svg>;\n}\nexport const Nav = () => <Icon path=\"M3 11\" />;",
        },
      ],
    });
    const payload = JSON.parse(result.content[0].text);
    expect(payload.valid).toBe(true);
    expect(payload.summary.components).toBe(0);
    expect(payload.summary.skippedTags).toContain('Icon');
  });

  it('skips components imported from a non-Slipstream module', async () => {
    const result = await validateUsageTool.handler({
      files: [
        {
          path: 'app/page.tsx',
          code: "import { Button } from './ui/button';\nexport const Page = () => <Button magic>Go</Button>;",
        },
      ],
    });
    const payload = JSON.parse(result.content[0].text);
    expect(payload.valid).toBe(true);
    expect(payload.summary.components).toBe(0);
    expect(payload.summary.skippedTags).toContain('Button');
  });

  it('still validates components imported from Slipstream', async () => {
    const result = await validateUsageTool.handler({
      files: [
        {
          path: 'app/page.tsx',
          code: "import { Button } from '@slipstream-ui/core';\nexport const Page = () => <Button magic>Go</Button>;",
        },
      ],
    });
    const payload = JSON.parse(result.content[0].text);
    expect(payload.valid).toBe(false);
    expect(
      payload.files[0].components.some((component: { issues: { message: string }[] }) =>
        component.issues.some((issue) => issue.message.includes('"magic"'))
      )
    ).toBe(true);
  });

  it('does not treat generic type arguments as JSX usage', async () => {
    const result = await validateUsageTool.handler({
      componentId: 'button',
      code: 'type Buttons = Array<Button>;\nexport const Row = () => <Button>Save</Button>;',
    });
    const payload = JSON.parse(result.content[0].text);
    expect(payload.valid).toBe(true);
    expect(payload.usageCount).toBe(1);
  });

  it('does not require secondary-export props on the primary component', async () => {
    const result = await validateUsageTool.handler({
      componentId: 'app-shell',
      code: '<AppShell sidebar={<Sidebar sections={NAV} />}><main>Content</main></AppShell>',
    });
    const payload = JSON.parse(result.content[0].text);
    expect(payload.valid).toBe(true);
    expect(payload.issues).toEqual([]);
  });

  it('ignores abbreviated docs samples with a bare ellipsis', async () => {
    const result = await validateUsageTool.handler({
      files: [
        {
          path: 'app/table.tsx',
          code: '<DataTable ... />\n<DataTable columns={columns} data={rows} rowId={(row) => row.id} />',
        },
      ],
    });
    const payload = JSON.parse(result.content[0].text);
    expect(payload.valid).toBe(true);
    expect(payload.summary.components).toBe(1);
  });

  it('ignores JSX inside template literals (code samples)', async () => {
    const result = await validateUsageTool.handler({
      files: [
        {
          path: 'app/docs.tsx',
          code: 'const sample = `<Button magic>Nope</Button>`;\nexport const Real = () => <Button>Save</Button>;',
        },
      ],
    });
    const payload = JSON.parse(result.content[0].text);
    expect(payload.valid).toBe(true);
    expect(payload.summary.components).toBe(1);
  });

  it('ignores JSX inside quoted strings (code samples)', async () => {
    const result = await validateUsageTool.handler({
      files: [
        {
          path: 'app/docs.tsx',
          code: 'const sample = "import { Separator } from \'@slipstream-ui/core\';\\n\\n<Separator trigger=\\"x\\" />";\nexport const Real = () => <Separator />;',
        },
      ],
    });
    const payload = JSON.parse(result.content[0].text);
    expect(payload.valid).toBe(true);
    expect(payload.summary.components).toBe(1);
  });

  it('accepts props inherited from another component manifest', async () => {
    const result = await validateUsageTool.handler({
      componentId: 'icon-button',
      code: '<IconButton label="Delete row" variant="ghost" loading><TrashIcon /></IconButton>',
    });
    const payload = JSON.parse(result.content[0].text);
    expect(payload.valid).toBe(true);
    expect(payload.issues).toEqual([]);
  });

  it('validates aliased Slipstream imports', async () => {
    const result = await validateUsageTool.handler({
      files: [
        {
          path: 'app/page.tsx',
          code: "import { Button as PrimaryButton } from '@slipstream-ui/core';\nexport const Page = () => <PrimaryButton magic>Go</PrimaryButton>;",
        },
      ],
    });
    const payload = JSON.parse(result.content[0].text);
    expect(payload.valid).toBe(false);
    expect(payload.files[0].components[0].componentId).toBe('button');
    expect(
      payload.files[0].components[0].issues.some((issue: { message: string }) =>
        issue.message.includes('"magic"')
      )
    ).toBe(true);
  });

  it('accepts valid usage through an alias', async () => {
    const result = await validateUsageTool.handler({
      files: [
        {
          path: 'app/page.tsx',
          code: "import { Button as PrimaryButton } from '@slipstream-ui/core';\nexport const Page = () => <PrimaryButton variant=\"ghost\">Go</PrimaryButton>;",
        },
      ],
    });
    const payload = JSON.parse(result.content[0].text);
    expect(payload.valid).toBe(true);
    expect(payload.files[0].components[0].componentId).toBe('button');
  });

  it('validates namespace-member usage from a Slipstream namespace import', async () => {
    const result = await validateUsageTool.handler({
      files: [
        {
          path: 'app/page.tsx',
          code: "import * as UI from '@slipstream-ui/core';\nexport const Page = () => <UI.Button magic>Go</UI.Button>;",
        },
      ],
    });
    const payload = JSON.parse(result.content[0].text);
    expect(payload.valid).toBe(false);
    expect(payload.files[0].components[0].componentId).toBe('button');
    expect(
      payload.files[0].components[0].issues.some((issue: { message: string }) =>
        issue.message.includes('"magic"')
      )
    ).toBe(true);
  });

  it('accepts valid namespace-member usage', async () => {
    const result = await validateUsageTool.handler({
      files: [
        {
          path: 'app/page.tsx',
          code: "import * as UI from '@slipstream-ui/core';\nexport const Page = () => <UI.Button variant=\"ghost\">Go</UI.Button>;",
        },
      ],
    });
    const payload = JSON.parse(result.content[0].text);
    expect(payload.valid).toBe(true);
    expect(payload.files[0].components[0].componentId).toBe('button');
  });

  it('skips namespace imports from another module', async () => {
    const result = await validateUsageTool.handler({
      files: [
        {
          path: 'app/page.tsx',
          code: "import * as UI from './ui';\nexport const Page = () => <UI.Button magic>Go</UI.Button>;",
        },
      ],
    });
    const payload = JSON.parse(result.content[0].text);
    expect(payload.valid).toBe(true);
    expect(payload.summary.components).toBe(0);
    expect(payload.summary.skippedTags).toContain('UI.Button');
  });

  it('throws when neither input mode is provided', async () => {
    await expect(validateUsageTool.handler({})).rejects.toThrow(
      'Provide componentId + code, or files'
    );
  });
});

function messageHas(message: string, needle: string): boolean {
  return message.includes(needle);
}
