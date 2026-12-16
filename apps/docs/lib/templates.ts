/**
 * Copy-paste templates rendered on /docs/templates.
 *
 * Kept out of the page component so tests can assert that the published
 * snippets stay complete (user message, HTTP error check, abort cleanup,
 * regeneration of the previous prompt, real approval callback boundary).
 */
export type Template = {
  /** Stable anchor used by homepage teaser cards. */
  id: string;
  name: string;
  description: string;
  features: string[];
  code: string;
};

export const templates: Template[] = [
  {
    id: 'streaming-chat',
    name: 'Streaming chat',
    description:
      'The core pattern: streaming markdown responses, stop-generation, auto-scroll pinning, and feedback actions. ~130 lines.',
    features: ['Response + Message', 'Stop button', 'Scroll pill', 'MessageActions'],
    code: `'use client';

import { useEffect, useRef, useState } from 'react';
import {
  Conversation,
  MessageActions,
  PromptInput,
  Response,
} from '@slipstream-ui/ai';
import type { MessageData } from '@slipstream-ui/ai';

export function StreamingChat() {
  const [messages, setMessages] = useState<MessageData[]>([]);
  const [streamingId, setStreamingId] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const lastPromptRef = useRef('');
  const lastAssistantIdRef = useRef<string | null>(null);
  const busyRef = useRef(false);

  useEffect(() => () => abortRef.current?.abort(), []);

  async function send(text: string, { regenerate = false } = {}) {
    if (!text.trim() || busyRef.current) return;
    busyRef.current = true;
    lastPromptRef.current = text;

    const controller = new AbortController();
    abortRef.current = controller;
    const assistantId = crypto.randomUUID();
    const previousAssistantId = lastAssistantIdRef.current;
    lastAssistantIdRef.current = assistantId;

    const userMessage: MessageData = { id: crypto.randomUUID(), role: 'user', content: text };
    const assistantMessage: MessageData = { id: assistantId, role: 'assistant', content: '' };
    setMessages((prev) =>
      regenerate
        ? [...prev.filter((m) => m.id !== previousAssistantId), assistantMessage]
        : [...prev, userMessage, assistantMessage]
    );
    setStreamingId(assistantId);

    const decoder = new TextDecoder();
    let content = '';
    const update = (next: string) =>
      setMessages((prev) => prev.map((m) => (m.id === assistantId ? { ...m, content: next } : m)));

    try {
      // Your transport: any endpoint that streams text chunks.
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: text }),
        signal: controller.signal,
      });
      if (!response.ok) throw new Error(\`Request failed (\${response.status})\`);
      if (!response.body) throw new Error('Response has no body');

      const reader = response.body.getReader();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        content += decoder.decode(value, { stream: true });
        update(content);
      }
      content += decoder.decode();
      update(content);
    } catch (error) {
      if ((error as Error).name !== 'AbortError') {
        update(content || 'Something went wrong. Please try again.');
      }
    } finally {
      if (abortRef.current === controller) abortRef.current = null;
      busyRef.current = false;
      setStreamingId(null);
    }
  }

  const lastMessage = messages.at(-1);

  return (
    <div className="flex flex-col h-[600px]">
      <Conversation
        messages={messages}
        streamingMessageId={streamingId ?? undefined}
        renderContent={(content) => <Response parseIncompleteMarkdown>{content}</Response>}
        className="flex-1"
      />
      {lastMessage?.role === 'assistant' && streamingId === null && (
        <div className="pl-12">
          <MessageActions
            content={lastMessage.content}
            onFeedback={(rating) => console.log('feedback', rating)}
            onRegenerate={() => send(lastPromptRef.current, { regenerate: true })}
          />
        </div>
      )}
      <PromptInput
        onSubmit={(value) => send(value)}
        isLoading={streamingId !== null}
        onStop={() => abortRef.current?.abort()}
      />
    </div>
  );
}`,
  },
  {
    id: 'agent-dashboard',
    name: 'Agent dashboard',
    description:
      'Tool calls with human-in-the-loop approval, reasoning steps, and task progress: the pattern for autonomous agents.',
    features: ['Confirmation gate', 'ToolCall lifecycle', 'Reasoning panel', 'ChainThought'],
    code: `'use client';

import { useState } from 'react';
import {
  ChainThought,
  Confirmation,
  Reasoning,
  ToolCall,
} from '@slipstream-ui/ai';
import type { ToolCallData } from '@slipstream-ui/ai';

type ApprovalState =
  | 'pending'
  | 'approved'
  | 'rejected'
  | 'executing'
  | 'completed'
  | 'failed';

/**
 * Approval here is only a UI decision. \`onExecute\` is the authorization
 * boundary: the parent re-checks permissions, executes the tool outside this
 * component, and resolves only after the execution system accepts the request.
 */
export function AgentActivity({
  toolCall,
  onExecute,
}: {
  toolCall: ToolCallData;
  onExecute: (toolCall: ToolCallData) => Promise<void>;
}) {
  const [state, setState] = useState<ApprovalState>('pending');

  async function handleApprove() {
    setState('approved');
    setState('executing');
    try {
      await onExecute(toolCall);
      setState('completed');
    } catch {
      setState('failed');
    }
  }

  return (
    <div className="space-y-4 max-w-xl">
      {/* Pause destructive actions until the user approves */}
      {(state === 'pending' || state === 'rejected') && (
        <Confirmation
          title="Delete all files in /tmp?"
          description="This affects 14 files and cannot be undone."
          toolName={toolCall.name}
          onApprove={handleApprove}
          onReject={() => setState('rejected')}
        />
      )}

      {state === 'executing' && <p role="status">Executing approved action…</p>}
      {state === 'completed' && <ToolCall toolCall={toolCall} />}
      {state === 'failed' && (
        <p role="alert">The action did not complete. Nothing was changed.</p>
      )}

      <Reasoning
        steps={[
          { id: '1', content: 'Parse user intent' },
          { id: '2', content: 'Select delete_files tool' },
          { id: '3', content: 'Await user approval' },
        ]}
      />

      <ChainThought
        steps={[
          { id: 't1', content: 'Scan directory', status: 'completed' },
          { id: 't2', content: 'Request approval', status: state === 'pending' ? 'pending' : 'completed' },
        ]}
      />
    </div>
  );
}`,
  },
  {
    id: 'rag-citations',
    name: 'RAG citations',
    description:
      'Grounded answers with inline citations and a sources footer: the pattern for search and knowledge-base products.',
    features: ['InlineCitation chips', 'Sources footer', 'Suggestions'],
    code: `import {
  InlineCitation,
  Sources,
  Suggestions,
} from '@slipstream-ui/ai';
import type { SourceItem } from '@slipstream-ui/ai';

type GroundedAnswer = {
  answer: string;       // markdown with {{citation:N}} markers
  sources: SourceItem[];
  followUps: { id: string; text: string }[];
};

// Resolve citation markers to InlineCitation chips at render time.
function renderAnswer(answer: string, sources: SourceItem[]) {
  return answer.split(/\\{\\{citation:(\\d+)\\}\\}/).map((part, i) => {
    const source = sources[Number(part) - 1];
    if (i % 2 === 1 && source) {
      return <InlineCitation key={i} source={source} />;
    }
    return part;
  });
}

export function GroundedResponse({ result }: { result: GroundedAnswer }) {
  return (
    <div>
      <p>{renderAnswer(result.answer, result.sources)}</p>

      <Sources sources={result.sources} maxDisplay={3} />

      <Suggestions suggestions={result.followUps} />
    </div>
  );
}`,
  },
  {
    id: 'form-with-validation',
    name: 'Form with validation',
    description:
      'Field-level validation, error states, and submit handling: the pattern for settings, signup, and data-entry flows.',
    features: ['Label + Input', 'Switch + Checkbox', 'Error states', 'Textarea + Select'],
    code: [
      "'use client';",
      '',
      "import { useState } from 'react';",
      'import {',
      '  Button,',
      '  Checkbox,',
      '  Input,',
      '  Label,',
      '  Select,',
      '  Switch,',
      '  Textarea,',
      "} from '@slipstream-ui/core';",
      '',
      'type FormErrors = {',
      '  email?: string;',
      '  password?: string;',
      '};',
      '',
      'export function SignupForm() {',
      "  const [email, setEmail] = useState('');",
      "  const [password, setPassword] = useState('');",
      "  const [bio, setBio] = useState('');",
      "  const [role, setRole] = useState('member');",
      '  const [agree, setAgree] = useState(false);',
      '  const [notify, setNotify] = useState(true);',
      '  const [errors, setErrors] = useState<FormErrors>({});',
      '',
      '  function validate(): boolean {',
      '    const next: FormErrors = {};',
      "    if (!email) next.email = 'Email is required';",
      "    else if (!email.includes('@')) next.email = 'Enter a valid email';",
      "    if (!password) next.password = 'Password is required';",
      "    else if (password.length < 8) next.password = 'Must be at least 8 characters';",
      '    setErrors(next);',
      '    return Object.keys(next).length === 0;',
      '  }',
      '',
      '  function handleSubmit(event: React.FormEvent) {',
      '    event.preventDefault();',
      '    if (!validate()) return;',
      '    // Submit to your API',
      '  }',
      '',
      '  return (',
      '    <form onSubmit={handleSubmit} className="space-y-4 max-w-md">',
      '      <div className="space-y-1.5">',
      '        <Label htmlFor="email">Email</Label>',
      '        <Input',
      '          id="email"',
      '          type="email"',
      '          value={email}',
      '          onChange={(e) => setEmail(e.target.value)}',
      '          aria-invalid={Boolean(errors.email)}',
      "          aria-describedby={errors.email ? 'email-error' : undefined}",
      "          className={errors.email ? 'border-destructive' : ''}",
      '        />',
      '        {errors.email && (',
      "          <p id=\"email-error\" className=\"text-xs text-destructive\">{errors.email}</p>",
      '        )}',
      '      </div>',
      '',
      '      <div className="space-y-1.5">',
      '        <Label htmlFor="password">Password</Label>',
      '        <Input',
      '          id="password"',
      '          type="password"',
      '          value={password}',
      '          onChange={(e) => setPassword(e.target.value)}',
      '          aria-invalid={Boolean(errors.password)}',
      "          aria-describedby={errors.password ? 'password-error' : undefined}",
      "          className={errors.password ? 'border-destructive' : ''}",
      '        />',
      '        {errors.password && (',
      "          <p id=\"password-error\" className=\"text-xs text-destructive\">{errors.password}</p>",
      '        )}',
      '      </div>',
      '',
      '      <div className="space-y-1.5">',
      '        <Label htmlFor="role">Role</Label>',
      '        <Select',
      '          id="role"',
      '          value={role}',
      '          onChange={(e) => setRole(e.target.value)}',

      '          options={[',
      "            { value: 'member', label: 'Member' },",
      "            { value: 'admin', label: 'Admin' },",
      '          ]}',
      '        />',
      '      </div>',
      '',
      '      <div className="space-y-1.5">',
      '        <Label htmlFor="bio">Bio</Label>',
      '        <Textarea',
      '          id="bio"',
      '          value={bio}',
      '          onChange={(e) => setBio(e.target.value)}',
      '          placeholder="Tell us about yourself"',
      '          maxLength={280}',
      '        />',
      '      </div>',
      '',
      '      <div className="flex items-center gap-2">',
      '        <Checkbox id="agree" checked={agree} onCheckedChange={setAgree} />',
      '        <Label htmlFor="agree">Accept terms and conditions</Label>',
      '      </div>',
      '',
      '      <div className="flex items-center justify-between">',
      '        <Label htmlFor="notify">Email notifications</Label>',
      '        <Switch id="notify" checked={notify} onCheckedChange={setNotify} />',
      '      </div>',
      '',
      '      <Button type="submit" disabled={!agree}>Create account</Button>',
      '    </form>',
      '  );',
      '}',
    ].join('\n'),
  },
  {
    id: 'multi-thread-chat',
    name: 'Multi-thread chat',
    description:
      'Thread list beside the active conversation: per-thread message state, thread-scoped streaming, and a key-reset that keeps scroll state independent. The structure behind every chat product with a sidebar.',
    features: ['threads[] + activeId', 'Thread-scoped streaming', 'Conversation key reset', 'New thread flow'],
    code: `'use client';

import { useState } from 'react';
import { Conversation, PromptInput, Response } from '@slipstream-ui/ai';
import type { MessageData } from '@slipstream-ui/ai';

type Thread = { id: string; title: string; messages: MessageData[]; streamingId?: string | null };

export function MultiThreadChat({ initial }: { initial: Thread[] }) {
  const [threads, setThreads] = useState(initial);
  const [activeId, setActiveId] = useState(initial[0].id);
  const active = threads.find((t) => t.id === activeId)!;

  const patch = (id: string, next: Partial<Thread>) =>
    setThreads((prev) => prev.map((t) => (t.id === id ? { ...t, ...next } : t)));

  async function send(text: string) {
    // Stream into the thread captured at send time: never "the active one",
    // the user may switch threads mid-generation.
    const target = active.id;
    patch(target, { messages: [...active.messages, { id: crypto.randomUUID(), role: 'user', content: text }] });
    // ... append assistant message, stream chunks into target thread only,
    //     clear target.streamingId when done.
  }

  return (
    <div className="flex h-[600px]">
      <aside className="w-56 space-y-1 border-r p-2">
        {threads.map((t) => (
          <button key={t.id} onClick={() => setActiveId(t.id)}
            className={'block w-full truncate rounded-md px-2 py-1.5 text-left text-sm ' +
              (t.id === active.id ? 'bg-primary/10 text-primary' : 'text-muted-foreground')}>
            {t.title}
          </button>
        ))}
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* key resets scroll + welcome state per thread */}
        <Conversation
          key={active.id}
          messages={active.messages}
          streamingMessageId={active.streamingId ?? undefined}
          renderContent={(content) => <Response parseIncompleteMarkdown>{content}</Response>}
          className="flex-1"
        />
        <PromptInput onSubmit={send} isLoading={Boolean(active.streamingId)} />
      </div>
    </div>
  );
}`,
  },
];
