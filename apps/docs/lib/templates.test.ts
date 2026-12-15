import { describe, expect, it } from 'vitest';
import { templates } from './templates';

function byId(id: string) {
  const template = templates.find((entry) => entry.id === id);
  if (!template) throw new Error(`Missing template ${id}`);
  return template;
}

describe('published copy-paste templates', () => {
  it('has unique, non-empty templates with stable anchors', () => {
    const ids = templates.map((template) => template.id);
    expect(new Set(ids).size).toBe(templates.length);
    for (const template of templates) {
      expect(template.name.length).toBeGreaterThan(0);
      expect(template.code.length).toBeGreaterThan(100);
      expect(template.features.length).toBeGreaterThan(0);
    }
  });

  it('streaming chat handles the full request lifecycle', () => {
    const code = byId('streaming-chat').code;
    // Adds the user message, checks HTTP and body, flushes the decoder, cleans up.
    expect(code).toContain("role: 'user', content: text");
    expect(code).toContain('if (!response.ok)');
    expect(code).toContain('if (!response.body)');
    expect(code).not.toContain('response.body!');
    expect(code).toContain('decoder.decode()');
    expect(code).toContain('finally {');
    expect(code).toContain('busyRef.current');
    // Uses the exported data type alias (the component owns the bare `Message` name).
    expect(code).toContain("import type { MessageData } from '@slipstream-ui/ai'");
    expect(code).not.toContain("import type { Message } from '@slipstream-ui/ai'");
    expect(code).toContain('AbortError');
    // Regenerate repeats the previous prompt instead of sending the word.
    expect(code).not.toContain("send('Regenerate')");
    expect(code).toContain('send(lastPromptRef.current, { regenerate: true })');
    // Feedback is wired to a defined callback, not an undeclared analytics global.
    expect(code).not.toContain('analytics.track');
  });

  it('agent approval stays a UI decision behind an execution callback', () => {
    const code = byId('agent-dashboard').code;
    expect(code).toContain('onExecute: (toolCall: ToolCallData) => Promise<void>');
    expect(code).toContain('await onExecute(toolCall)');
    expect(code).toContain("state === 'executing'");
    expect(code).toContain("state === 'failed'");
    expect(code).not.toContain("console.log('cancelled')");
  });
});
