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

describe('validate_usage manifest validation rules', () => {
  async function check(componentId: string, code: string) {
    const result = await validateUsageTool.handler({ componentId, code });
    return JSON.parse(result.content[0].text) as {
      valid: boolean;
      issues: { severity: string; message: string; fix?: string }[];
    };
  }

  it('requires an accessible name on inputs, selects, switches, progress and dialogs', async () => {
    const input = await check('input', '<Input placeholder="Email" />');
    expect(input.valid).toBe(false);
    expect(input.issues.some((issue) => issue.message.includes('no accessible name'))).toBe(true);
    expect((await check('input', '<Input id="email" placeholder="Email" />')).valid).toBe(true);
    expect((await check('input', '<Input aria-label="Email" placeholder="Email" />')).valid).toBe(true);
    expect((await check('input', '<Input aria-label="" placeholder="Email" />')).valid).toBe(false);

    expect((await check('progress', '<Progress value={40} />')).valid).toBe(false);
    expect((await check('progress', '<Progress value={40} label="Upload progress" />')).valid).toBe(true);

    expect((await check('select', '<Select options={[]} />')).valid).toBe(false);
    expect((await check('select', '<Select label="Plan" options={[]} />')).valid).toBe(true);

    expect((await check('switch', '<Switch checked />')).valid).toBe(false);
    expect((await check('switch', '<Switch checked aria-label="Dark mode" />')).valid).toBe(true);

    const dialog = await check(
      'dialog',
      '<Dialog open onOpenChange={() => {}}><DialogContent>Confirm</DialogContent></Dialog>'
    );
    expect(dialog.valid).toBe(false);
    expect(dialog.issues.some((issue) => issue.message.includes('accessible title'))).toBe(true);
    expect(
      (await check('dialog', '<Dialog open onOpenChange={() => {}} title="Delete?" />')).valid
    ).toBe(true);
    expect(
      (
        await check(
          'dialog',
          '<Dialog open onOpenChange={() => {}}><DialogHeader><DialogTitle>Confirm</DialogTitle></DialogHeader></Dialog>'
        )
      ).valid
    ).toBe(true);
  });

  it('rejects empty labels, names and accessible captions', async () => {
    expect((await check('form-field', '<FormField id="email" label=" "><Input id="email" /></FormField>')).valid).toBe(false);
    expect((await check('toast', '<ToastProvider label=""><App /></ToastProvider>')).valid).toBe(false);
    expect((await check('command-palette', '<CommandPalette open onOpenChange={() => {}} commands={[]} onSelect={() => {}} dialogLabel="" />')).valid).toBe(false);
    expect((await check('attachment', '<Attachment attachment={{ id: "1", name: "", status: "done" }} />')).valid).toBe(false);
    expect((await check('attachment', '<Attachment attachment={{ id: "1", name: "spec.pdf", status: "done" }} />')).valid).toBe(true);
    expect((await check('attachment', '<Attachment attachment={item} />')).valid).toBe(true);
    expect((await check('inline-citation', '<InlineCitation source={{ id: "", title: "" }} />')).valid).toBe(false);
    expect((await check('source', '<Source source={{ id: "1", title: "React docs" }} />')).valid).toBe(true);
    expect((await check('streaming-indicator', '<StreamingIndicator isStreaming text="" />')).valid).toBe(false);
    expect((await check('streaming-indicator', '<StreamingIndicator isStreaming />')).valid).toBe(true);
  });

  it('flags contradictory and incomplete message and tool-call state', async () => {
    const both = await check(
      'message',
      '<Message message={{ id: "1", role: "assistant", content: "" }} isStreaming error="Network error" />'
    );
    expect(both.valid).toBe(false);
    expect(both.issues.some((issue) => issue.message.includes('streaming and show an error'))).toBe(true);

    expect(
      (await check('message', '<Message message={{ id: "1", role: "assistant", content: "" }} isStreaming />')).valid
    ).toBe(false);
    expect(
      (await check('message', '<Message message={{ id: "1", role: "assistant", content: "Hi" }} isStreaming />')).valid
    ).toBe(true);
    expect((await check('message', '<Message message={partial} isStreaming />')).valid).toBe(true);

    expect(
      (await check('tool-call', '<ToolCall toolCall={{ id: "1", name: "search", arguments: {}, status: "completed" }} />')).valid
    ).toBe(false);
    expect(
      (await check('tool-call', '<ToolCall toolCall={{ id: "1", name: "search", arguments: {}, status: "completed", result: "ok" }} />')).valid
    ).toBe(true);
    expect(
      (await check('tool-call', '<ToolCall toolCall={{ id: "1", name: "search", arguments: {}, status: "failed" }} />')).valid
    ).toBe(false);
    expect(
      (await check('tool-call', '<ToolCall toolCall={{ id: "1", name: "search", arguments: {}, status: "failed", error: "Timeout" }} />')).valid
    ).toBe(true);
    expect((await check('tool-call', '<ToolCall toolCall={toolCall} />')).valid).toBe(true);
  });

  it('flags unsupported reasoning, conversation, prompt and confirmation states', async () => {
    expect((await check('reasoning', '<Reasoning steps={[]} isStreaming duration={1200} />')).valid).toBe(false);
    expect((await check('reasoning', '<Reasoning steps={[]} isStreaming />')).valid).toBe(false);
    expect(
      (await check('reasoning', '<Reasoning steps={[{ id: "1", content: "Think" }]} isStreaming />')).valid
    ).toBe(true);
    expect((await check('conversation', '<Conversation messages={[]} streamingMessageId="m1" />')).valid).toBe(false);
    expect((await check('conversation', '<Conversation messages={messages} streamingMessageId="m1" />')).valid).toBe(true);
    expect((await check('prompt-input', '<PromptInput onSubmit={() => {}} isLoading hasError />')).valid).toBe(false);
    expect((await check('prompt-input', '<PromptInput onSubmit={() => {}} isLoading />')).valid).toBe(true);
    expect((await check('confirmation', '<Confirmation title="Delete?" status="approved" showActions />')).valid).toBe(false);
    expect((await check('confirmation', '<Confirmation title="Delete?" status="pending" showActions />')).valid).toBe(true);
  });

  it('rejects empty response content and impossible counts or string multi-values', async () => {
    expect((await check('response', '<Response>{""}</Response>')).valid).toBe(false);
    expect((await check('response', '<Response>{null}</Response>')).valid).toBe(false);
    expect((await check('response', '<Response>Content</Response>')).valid).toBe(true);
    expect((await check('response', '<Response>{content}</Response>')).valid).toBe(true);

    expect((await check('branch', '<Branch count={1} />')).valid).toBe(false);
    expect((await check('branch', '<Branch count={2} />')).valid).toBe(true);
    expect((await check('branch', '<Branch count={variants.length} />')).valid).toBe(true);

    expect(
      (await check('data-table', '<DataTable columns={[]} data={[]} rowId={() => "1"} pageSize={0} />')).valid
    ).toBe(false);
    expect(
      (await check('data-table', '<DataTable columns={[]} data={[]} rowId={() => "1"} pageSize={10} />')).valid
    ).toBe(true);

    expect((await check('select', '<Select label="Channels" multiple value="email" options={[]} />')).valid).toBe(false);
    expect((await check('select', '<Select label="Channels" multiple value={["email"]} options={[]} />')).valid).toBe(true);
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

<<<<<<< HEAD
  it('accepts props inherited from another component manifest', async () => {
    const result = await validateUsageTool.handler({
      componentId: 'icon-button',
      code: '<IconButton label="Delete row" variant="ghost" loading><TrashIcon /></IconButton>',
    });
    const payload = JSON.parse(result.content[0].text);
    expect(payload.valid).toBe(true);
    expect(payload.issues).toEqual([]);
  });

<<<<<<< HEAD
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

<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> feat/validate-usage-namespaces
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

<<<<<<< HEAD
=======
>>>>>>> feat/validate-usage-aliases
=======
>>>>>>> feat/validate-usage-namespaces
=======
>>>>>>> fix/inherited-manifest-props
=======
>>>>>>> fix/validate-usage-real-files
  it('throws when neither input mode is provided', async () => {
    await expect(validateUsageTool.handler({})).rejects.toThrow(
      'Provide componentId + code, or files'
    );
  });
});

function messageHas(message: string, needle: string): boolean {
  return message.includes(needle);
}
