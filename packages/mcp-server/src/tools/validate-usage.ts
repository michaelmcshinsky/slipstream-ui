import {
  getManifest,
  loadRegistry,
  type RegistryManifest,
  type ValidationPredicate,
  type ValidationRule,
} from '../registry';
import type { McpTool } from './types';

type UsageIssue = {
  severity: 'error' | 'warning';
  message: string;
  /** Concrete next action an agent can apply without more context. */
  fix?: string;
};

type StaticObject = { [key: string]: StaticValue };
type StaticValue = string | number | boolean | null | StaticValue[] | StaticObject | typeof UNKNOWN_VALUE;
type ParsedValue = { known: true; value: StaticValue } | { known: false };

const UNKNOWN_VALUE = Symbol('unknown-static-value');

type ComponentAttribute = {
  name: string;
  /** Quoted string value, when the attribute used string syntax. */
  value?: string;
  /** Static literal parsed from the attribute value; dynamic expressions are unknown. */
  literal: ParsedValue;
};

type ComponentUsage = {
  attributes: ComponentAttribute[];
  selfClosing: boolean;
  hasChildren: boolean;
  /** Raw JSX between the opening and closing tag, used for a11y heuristics. */
  childrenCode: string;
};

type ComponentValidation = {
  componentId: string;
  exportName: string;
  usageCount: number;
  valid: boolean;
  issues: UsageIssue[];
};

type SourceFile = {
  path: string;
  code: string;
};

/**
 * Native HTML/React attributes are inherited through `...props` and are not
 * documented in manifests (manifests list component-specific props). Treat
 * them as valid so the validator catches hallucinated props without flagging
 * standard DOM attributes.
 */
const NATIVE_ATTRIBUTES = new Set([
  'id', 'name', 'className', 'style', 'title', 'role', 'tabIndex', 'disabled',
  'required', 'placeholder', 'type', 'value', 'defaultValue', 'checked',
  'defaultChecked', 'form', 'autoComplete', 'autoFocus', 'min', 'max', 'step',
  'multiple', 'readOnly', 'hidden', 'target', 'rel', 'href', 'src', 'alt',
  'width', 'height', 'htmlFor', 'children', 'key', 'ref', 'dir', 'lang',
  'draggable', 'contentEditable', 'spellCheck', 'accept', 'capture', 'files',
  'rows', 'cols', 'wrap', 'maxLength', 'minLength', 'pattern', 'size',
  'inputMode', 'enterKeyHint', 'download', 'referrerPolicy', 'crossOrigin',
  'loading', 'decoding', 'srcSet', 'sizes', 'media', 'poster', 'controls',
  'loop', 'muted', 'preload', 'playsInline', 'colSpan', 'rowSpan', 'scope',
  'headers', 'abbr', 'dateTime', 'open', 'start', 'reversed', 'valueAsNumber',
]);

function isNativeAttribute(name: string): boolean {
  return (
    NATIVE_ATTRIBUTES.has(name) ||
    name.startsWith('aria-') ||
    name.startsWith('data-') ||
    /^on[A-Z]/.test(name)
  );
}

/** Read a balanced `{...}` expression starting at `start`. */
function readBalanced(code: string, start: number): number {
  let depth = 0;
  let quote: string | null = null;
  for (let index = start; index < code.length; index += 1) {
    const char = code[index];
    if (quote) {
      if (char === '\\') {
        index += 1;
      } else if (char === quote) {
        quote = null;
      }
      continue;
    }
    if (char === '"' || char === "'" || char === '`') {
      quote = char;
    } else if (char === '{') {
      depth += 1;
    } else if (char === '}') {
      depth -= 1;
      if (depth === 0) return index;
    }
  }
  return code.length - 1;
}

/**
 * Find the `>` that closes an opening tag, ignoring `>` inside quoted strings
 * and brace expressions (nested JSX such as `brand={<Logo />}`).
 */
function findOpeningTagEnd(code: string, start: number): number {
  let braceDepth = 0;
  let quote: string | null = null;
  for (let index = start; index < code.length; index += 1) {
    const char = code[index];
    if (quote) {
      if (char === '\\') {
        index += 1;
      } else if (char === quote) {
        quote = null;
      }
      continue;
    }
    if (char === '"' || char === "'") {
      quote = char;
    } else if (char === '{') {
      braceDepth += 1;
    } else if (char === '}') {
      braceDepth = Math.max(0, braceDepth - 1);
    } else if (char === '>' && braceDepth === 0) {
      return index;
    }
  }
  return -1;
}

/**
 * True when `index` falls inside a JS line or block comment. Used so a
 * commented-out usage (or a component named in prose) is not validated.
 * Quotes on the same line are tracked to avoid treating `https://` as a
 * comment.
 */
function isInsideComment(code: string, index: number): boolean {
  const before = code.slice(0, index);
  const blockStart = before.lastIndexOf('/*');
  const blockEnd = before.lastIndexOf('*/');
  if (blockStart > blockEnd) return true;

  const lineStart = before.lastIndexOf('\n') + 1;
  const line = before.slice(lineStart);
  let quote: string | null = null;
  for (let cursor = 0; cursor < line.length - 1; cursor += 1) {
    const char = line[cursor];
    if (quote) {
      if (char === '\\') cursor += 1;
      else if (char === quote) quote = null;
      continue;
    }
    if (char === '"' || char === "'" || char === '`') {
      quote = char;
      continue;
    }
    if (char === '/' && line[cursor + 1] === '/' && line[cursor - 1] !== ':') return true;
  }
  return false;
}

/**
 * True when `index` falls inside a quoted string on the same line. Docs code
 * samples live inside strings and are not rendered components; real JSX tags
 * are not inside string literals (attribute values start after the tag name).
 */
function isInsideStringLiteral(code: string, index: number): boolean {
  const lineStart = code.lastIndexOf('\n', index - 1) + 1;
  let quote: string | null = null;
  for (let cursor = lineStart; cursor < index; cursor += 1) {
    const char = code[cursor];
    if (quote) {
      if (char === '\\') cursor += 1;
      else if (char === quote) quote = null;
    } else if (char === '"' || char === "'" || char === '`') {
      quote = char;
    }
  }
  return quote !== null;
}

/**
 * True when `index` falls inside a backtick template literal, which may span
 * lines (docs `code={`...`}` blocks). Real JSX never sits in a template.
 */
function isInsideTemplateLiteral(code: string, index: number): boolean {
  const before = code.slice(0, index);
  let ticks = 0;
  for (let cursor = 0; cursor < before.length; cursor += 1) {
    if (before[cursor] === '\\') cursor += 1;
    else if (before[cursor] === '`') ticks += 1;
  }
  return ticks % 2 === 1;
}

/**
 * `<Tag` immediately after an identifier is a TypeScript generic argument
 * (`DataTableColumn<Conversation>[]`), not JSX. JSX after text always has
 * whitespace or punctuation before it.
 */
function isGenericTypeArgument(code: string, index: number): boolean {
  const previous = index > 0 ? code[index - 1] : '';
  return /[A-Za-z0-9_$]/.test(previous);
}

<<<<<<< HEAD
/**
 * Tiny recursive-descent parser for static JS literals in JSX attributes:
 * strings, numbers, booleans, null, arrays and objects. Anything dynamic
 * (identifiers, calls, arrows, spreads, template interpolation) is UNKNOWN so
 * manifest rules never guess at runtime values.
 */
class StaticLiteralParser {
  private position = 0;

  constructor(private readonly source: string) {}

  parse(): ParsedValue {
    this.skipTrivia();
    const value = this.parseValue();
    this.skipTrivia();
    if (value === UNKNOWN_VALUE || this.position !== this.source.length) {
      return { known: false };
    }
    return { known: true, value };
  }

  private skipTrivia(): void {
    while (this.position < this.source.length) {
      const char = this.source[this.position];
      if (/\s/.test(char)) {
        this.position += 1;
      } else if (char === '/' && this.source[this.position + 1] === '/') {
        const newline = this.source.indexOf('\n', this.position);
        this.position = newline === -1 ? this.source.length : newline + 1;
      } else if (char === '/' && this.source[this.position + 1] === '*') {
        const close = this.source.indexOf('*/', this.position + 2);
        this.position = close === -1 ? this.source.length : close + 2;
      } else {
        break;
      }
    }
  }

  private parseValue(): StaticValue {
    this.skipTrivia();
    const char = this.source[this.position];
    if (char === undefined) return UNKNOWN_VALUE;
    if (char === '"' || char === "'" || char === '`') return this.parseString(char);
    if (char === '[') return this.parseArray();
    if (char === '{') return this.parseObject();

    const rest = this.source.slice(this.position);
    const numberMatch = /^-?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/.exec(rest);
    if (numberMatch) {
      const next = rest[numberMatch[0].length];
      if (next && /[A-Za-z0-9_$]/.test(next)) return UNKNOWN_VALUE;
      this.position += numberMatch[0].length;
      const parsed = Number(numberMatch[0]);
      return Number.isFinite(parsed) ? parsed : UNKNOWN_VALUE;
    }

    const identifierMatch = /^[A-Za-z_$][A-Za-z0-9_$]*/.exec(rest);
    if (identifierMatch) {
      const identifier = identifierMatch[0];
      this.position += identifier.length;
      if (identifier === 'true') return true;
      if (identifier === 'false') return false;
      if (identifier === 'null' || identifier === 'undefined') return null;
    }
    return UNKNOWN_VALUE;
  }

  private parseString(quote: string): StaticValue {
    let result = '';
    this.position += 1;
    while (this.position < this.source.length) {
      const char = this.source[this.position];
      this.position += 1;
      if (char === '\\') {
        const escaped = this.source[this.position];
        this.position += 1;
        if (escaped === undefined) return UNKNOWN_VALUE;
        if (escaped === 'n') result += '\n';
        else if (escaped === 't') result += '\t';
        else if (escaped === 'r') result += '\r';
        else result += escaped;
        continue;
      }
      if (quote === '`' && char === '$' && this.source[this.position] === '{') {
        return UNKNOWN_VALUE;
      }
      if (char === quote) return result;
      result += char;
    }
    return UNKNOWN_VALUE;
  }

  private parseArray(): StaticValue {
    this.position += 1;
    const items: StaticValue[] = [];
    this.skipTrivia();
    if (this.source[this.position] === ']') {
      this.position += 1;
      return items;
    }
    while (this.position < this.source.length) {
      this.skipTrivia();
      if (this.source.startsWith('...', this.position)) return UNKNOWN_VALUE;
      items.push(this.parseValue());
      this.skipTrivia();
      const char = this.source[this.position];
      if (char === ',') {
        this.position += 1;
        this.skipTrivia();
        if (this.source[this.position] === ']') {
          this.position += 1;
          return items;
        }
        continue;
      }
      if (char === ']') {
        this.position += 1;
        return items;
      }
      return UNKNOWN_VALUE;
    }
    return UNKNOWN_VALUE;
  }

  private parseObject(): StaticValue {
    this.position += 1;
    const result: StaticObject = {};
    this.skipTrivia();
    if (this.source[this.position] === '}') {
      this.position += 1;
      return result;
    }
    while (this.position < this.source.length) {
      this.skipTrivia();
      if (this.source.startsWith('...', this.position)) return UNKNOWN_VALUE;
      const char = this.source[this.position];
      let key: string;
      if (char === '"' || char === "'") {
        const parsedKey = this.parseString(char);
        if (typeof parsedKey !== 'string') return UNKNOWN_VALUE;
        key = parsedKey;
      } else {
        const keyMatch = /^(?:[A-Za-z_$][A-Za-z0-9_$]*|\d+)/.exec(this.source.slice(this.position));
        if (!keyMatch) return UNKNOWN_VALUE;
        key = keyMatch[0];
        this.position += key.length;
      }
      this.skipTrivia();
      const separator = this.source[this.position];
      if (separator === ':') {
        this.position += 1;
        result[key] = this.parseValue();
      } else if (separator === ',' || separator === '}') {
        // Shorthand property: the value is a runtime variable.
        result[key] = UNKNOWN_VALUE;
      } else {
        return UNKNOWN_VALUE;
      }
      this.skipTrivia();
      const next = this.source[this.position];
      if (next === ',') {
        this.position += 1;
        this.skipTrivia();
        if (this.source[this.position] === '}') {
          this.position += 1;
          return result;
        }
        continue;
      }
      if (next === '}') {
        this.position += 1;
        return result;
      }
      return UNKNOWN_VALUE;
    }
    return UNKNOWN_VALUE;
  }
}

function parseStaticLiteral(expression: string): ParsedValue {
  return new StaticLiteralParser(expression).parse();
}

=======
>>>>>>> fix/validate-usage-real-files
function parseAttributes(raw: string): ComponentAttribute[] {
  const attributes: ComponentAttribute[] = [];
  let index = 0;

  while (index < raw.length) {
    while (index < raw.length && /\s/.test(raw[index])) index += 1;
    if (index >= raw.length) break;
    // JS comments between attributes (common in docs snippets) are not props.
    if (raw[index] === '/' && raw[index + 1] === '/') {
      const newline = raw.indexOf('\n', index);
      index = newline === -1 ? raw.length : newline + 1;
      continue;
    }
    if (raw[index] === '/' && raw[index + 1] === '*') {
      const close = raw.indexOf('*/', index + 2);
      index = close === -1 ? raw.length : close + 2;
      continue;
    }
    if (raw[index] === '/') {
      index += 1;
      continue;
    }
    if (raw[index] === '{') {
      // Spread props cannot be validated.
      attributes.push({ name: '...', literal: { known: false } });
      index = readBalanced(raw, index) + 1;
      continue;
    }

    const nameStart = index;
    while (index < raw.length && /[A-Za-z0-9_:-]/.test(raw[index])) index += 1;
    if (index === nameStart) {
      index += 1;
      continue;
    }
    const name = raw.slice(nameStart, index);

    while (index < raw.length && /\s/.test(raw[index])) index += 1;
    let value: string | undefined;
    let literal: ParsedValue = { known: true, value: true };
    if (raw[index] === '=') {
      index += 1;
      while (index < raw.length && /\s/.test(raw[index])) index += 1;
      if (raw[index] === '"' || raw[index] === "'") {
        const quote = raw[index];
        index += 1;
        const valueStart = index;
        while (index < raw.length && raw[index] !== quote) index += 1;
        value = raw.slice(valueStart, index);
        literal = { known: true, value };
        index += 1;
      } else if (raw[index] === '{') {
        const expressionStart = index + 1;
        const expressionEnd = readBalanced(raw, index);
        literal = parseStaticLiteral(raw.slice(expressionStart, expressionEnd));
        index = expressionEnd + 1;
      } else {
        literal = { known: false };
      }
    }

    attributes.push({ name, value, literal });
  }

  return attributes;
}

/**
 * Extract attribute names from JSX usages of the component. Handles JSX-valued
 * props, arrow functions, and nested elements inside attribute braces.
 */
function findComponentUsages(code: string, exportName: string): ComponentUsage[] {
  const usages: ComponentUsage[] = [];
  let searchFrom = 0;

  while (searchFrom < code.length) {
    const start = code.indexOf(`<${exportName}`, searchFrom);
    if (start === -1) break;

    if (
      isInsideComment(code, start) ||
      isInsideStringLiteral(code, start) ||
      isInsideTemplateLiteral(code, start) ||
      isGenericTypeArgument(code, start)
    ) {
      searchFrom = start + 1;
      continue;
    }

    const afterName = code[start + exportName.length + 1];
    if (afterName && !/[\s/>]/.test(afterName)) {
      searchFrom = start + 1;
      continue;
    }

    const end = findOpeningTagEnd(code, start);
    if (end === -1) break;

    const raw = code.slice(start + exportName.length + 1, end);
    // Docs samples abbreviate props with a bare `...`; there is nothing to validate.
    if (/(^|[\s/])\.\.\.([\s/]|$)/.test(raw)) {
      searchFrom = end + 1;
      continue;
    }
    const selfClosing = /\/\s*$/.test(raw);
    const attributes = parseAttributes(raw);

    let hasChildren = false;
    let childrenCode = '';
    if (!selfClosing) {
      const after = code.slice(end + 1);
      const closing = new RegExp(`</${escapeRegExp(exportName)}\\s*>`).exec(after);
      if (closing) {
        childrenCode = after.slice(0, closing.index);
        hasChildren = childrenCode.trim().length > 0;
      }
    }

    usages.push({ attributes, selfClosing, hasChildren, childrenCode });
    searchFrom = end + 1;
  }

  return usages;
}

/** Levenshtein distance, used to suggest the prop the author probably meant. */
function editDistance(a: string, b: string): number {
  const cols = b.length + 1;
  let previous: number[] = Array.from({ length: cols }, (_, index) => index);

  for (let row = 1; row <= a.length; row += 1) {
    const current: number[] = [row];
    for (let col = 1; col < cols; col += 1) {
      const cost = a[row - 1] === b[col - 1] ? 0 : 1;
      current[col] = Math.min(
        previous[col] + 1,
        current[col - 1] + 1,
        previous[col - 1] + cost
      );
    }
    previous = current;
  }

  return previous[cols - 1];
}

/** Closest candidate within a length-relative threshold, else undefined. */
function closestMatch(value: string, candidates: string[]): string | undefined {
  const needle = value.toLowerCase();
  let best: { candidate: string; distance: number } | undefined;
  for (const candidate of candidates) {
    const distance = editDistance(needle, candidate.toLowerCase());
    if (!best || distance < best.distance) best = { candidate, distance };
  }
  if (!best) return undefined;
  const threshold = Math.max(2, Math.floor(value.length / 3));
  return best.distance <= threshold ? best.candidate : undefined;
}

function exportNameOf(manifest: RegistryManifest): string {
  return manifest.exportName ?? manifest.name.replace(/\s/g, '');
}

/**
 * Conservative accessible-name heuristic for icon-only triggers.
 *
 * Passing requires an aria-label/aria-labelledby/title, nested alt text, text
 * children, or an expression child (we cannot prove an expression is empty, so
 * it is treated as a potential name to avoid false positives).
 */
function hasAccessibleName(usage: ComponentUsage): boolean {
  const label = usage.attributes.find((attribute) =>
    ['aria-label', 'aria-labelledby', 'title'].includes(attribute.name)
  );
  if (label && (label.value === undefined || label.value.trim().length > 0)) return true;

  const children = usage.childrenCode.trim();
  if (!children) return false;
  if (/\balt\s*=\s*["'][^"']+["']/.test(children)) return true;
  if (/\{[^}]+\}/.test(children)) return true;

  const textOnly = children.replace(/<[^>]*>/g, ' ').trim();
  return textOnly.length > 0;
}

function isIconSize(usage: ComponentUsage): boolean {
  return usage.attributes.some((attribute) => attribute.name === 'size' && attribute.value === 'icon');
}

type StaticPathResolution =
  | { state: 'missing' }
  | { state: 'unknown' }
  | { state: 'value'; value: StaticValue };

type PredicateOutcome = boolean | 'unknown';

/**
 * Resolve a manifest prop path against static JSX literals. A missing root or
 * nested property is 'missing'; a dynamic parent or expression is 'unknown'.
 */
function resolveStaticPath(usage: ComponentUsage, propPath: string): StaticPathResolution {
  const [root, ...rest] = propPath.split('.');
  const attribute = usage.attributes.find((entry) => entry.name === root);
  if (!attribute) return { state: 'missing' };

  let current: StaticValue = attribute.literal.known ? attribute.literal.value : UNKNOWN_VALUE;
  for (const segment of rest) {
    if (current === UNKNOWN_VALUE) return { state: 'unknown' };
    if (current === null || Array.isArray(current) || typeof current !== 'object') {
      return { state: 'unknown' };
    }
    if (!Object.prototype.hasOwnProperty.call(current, segment)) return { state: 'missing' };
    current = current[segment];
  }
  return { state: 'value', value: current };
}

/** true/false for statically known emptiness; undefined when the value is dynamic. */
function staticNonEmpty(value: StaticValue): boolean | undefined {
  if (value === UNKNOWN_VALUE) return undefined;
  if (typeof value === 'string') return value.trim().length > 0;
  if (Array.isArray(value)) return value.length > 0;
  if (value === null) return false;
  if (typeof value === 'object') return Object.keys(value).length > 0;
  return true;
}

function valueHasType(value: StaticValue, type: NonNullable<ValidationPredicate['type']>): boolean | undefined {
  if (value === UNKNOWN_VALUE) return undefined;
  if (type === 'null') return value === null;
  if (type === 'array') return Array.isArray(value);
  if (type === 'object') return value !== null && typeof value === 'object' && !Array.isArray(value);
  return typeof value === type;
}

function combineOutcomes(outcomes: PredicateOutcome[]): PredicateOutcome {
  if (outcomes.some((outcome) => outcome === false)) return false;
  return outcomes.some((outcome) => outcome === 'unknown') ? 'unknown' : true;
}

/** Evaluate one manifest predicate against a JSX usage. */
function evaluatePredicate(usage: ComponentUsage, predicate: ValidationPredicate): PredicateOutcome {
  const resolution = resolveStaticPath(usage, predicate.prop);
  const outcomes: PredicateOutcome[] = [];
  const hasValue = resolution.state === 'value';
  const knownValue = hasValue ? resolution.value : undefined;
  const primitive =
    knownValue !== undefined && knownValue !== null && typeof knownValue !== 'object'
      ? knownValue
      : undefined;

  if (predicate.present !== undefined) {
    if (resolution.state === 'missing') outcomes.push(!predicate.present);
    else if (resolution.state === 'unknown') outcomes.push('unknown');
    else outcomes.push(predicate.present);
  }
  if (predicate.equals !== undefined) {
    if (resolution.state === 'missing') outcomes.push(false);
    else if (!hasValue || primitive === undefined || primitive === UNKNOWN_VALUE) outcomes.push('unknown');
    else outcomes.push(primitive === predicate.equals);
  }
  if (predicate.in !== undefined) {
    if (resolution.state === 'missing') outcomes.push(false);
    else if (!hasValue || primitive === undefined || primitive === UNKNOWN_VALUE) outcomes.push('unknown');
    else outcomes.push(predicate.in.includes(primitive));
  }
  if (predicate.truthy !== undefined) {
    if (resolution.state === 'missing') outcomes.push(!predicate.truthy);
    else if (!hasValue || knownValue === UNKNOWN_VALUE) outcomes.push('unknown');
    else outcomes.push(Boolean(knownValue) === predicate.truthy);
  }
  if (predicate.falsy !== undefined) {
    if (resolution.state === 'missing') outcomes.push(predicate.falsy);
    else if (!hasValue || knownValue === UNKNOWN_VALUE) outcomes.push('unknown');
    else outcomes.push(!knownValue === predicate.falsy);
  }
  for (const [key, flag] of [['nonEmpty', predicate.nonEmpty], ['empty', predicate.empty]] as const) {
    if (flag === undefined) continue;
    if (resolution.state === 'missing') {
      outcomes.push(key === 'nonEmpty' ? !flag : flag);
      continue;
    }
    if (resolution.state !== 'value') {
      outcomes.push('unknown');
      continue;
    }
    const nonEmpty = staticNonEmpty(resolution.value);
    if (nonEmpty === undefined) outcomes.push('unknown');
    else outcomes.push(key === 'nonEmpty' ? nonEmpty === flag : !nonEmpty === flag);
  }
  if (predicate.type !== undefined) {
    if (resolution.state === 'missing') outcomes.push(false);
    else if (resolution.state !== 'value') outcomes.push('unknown');
    else {
      const matches = valueHasType(resolution.value, predicate.type);
      outcomes.push(matches === undefined ? 'unknown' : matches);
    }
  }

  return outcomes.length > 0 ? combineOutcomes(outcomes) : 'unknown';
}

function attributeHasStaticName(attribute: ComponentAttribute): boolean {
  if (!attribute.literal.known) return true;
  return staticNonEmpty(attribute.literal.value) !== false;
}

function accessibleNameRuleSatisfied(
  usage: ComponentUsage,
  rule: Extract<ValidationRule, { kind: 'accessibleName' }>
): boolean {
  if (usage.attributes.some((attribute) => attribute.name === '...')) return true;
  const nameProps = new Set(['aria-label', 'aria-labelledby', 'title', ...(rule.props ?? [])]);
  if (
    usage.attributes.some(
      (attribute) => nameProps.has(attribute.name) && attributeHasStaticName(attribute)
    )
  ) {
    return true;
  }
  if (
    rule.allowId &&
    usage.attributes.some((attribute) => attribute.name === 'id' && attributeHasStaticName(attribute))
  ) {
    return true;
  }
  if (rule.allowChildren && hasAccessibleName(usage)) return true;
  for (const tag of rule.descendants ?? []) {
    if (new RegExp(`<${escapeRegExp(tag)}(?=[\\s/>])`).test(usage.childrenCode)) return true;
  }
  return false;
}

function childrenStaticallyEmpty(usage: ComponentUsage): boolean {
  const childrenAttribute = usage.attributes.find((attribute) => attribute.name === 'children');
  if (childrenAttribute) {
    if (!childrenAttribute.literal.known) return false;
    return staticNonEmpty(childrenAttribute.literal.value) === false;
  }
  const children = usage.childrenCode.trim();
  if (children.length === 0) return true;
  if (children.startsWith('{')) {
    const end = readBalanced(children, 0);
    if (end === children.length - 1) {
      const parsed = parseStaticLiteral(children.slice(1, end));
      if (parsed.known) return staticNonEmpty(parsed.value) === false;
    }
  }
  return false;
}

function formatRuleMessage(template: string, where: string, failing: string[] = []): string {
  const text = template.replace(/\{props\}/g, failing.join(', ')).replace(/\.$/, '');
  return `${text} (${where}).`;
}

/** Evaluate manifest-declared state and accessibility invariants for one usage. */
function evaluateValidationRules(
  manifest: RegistryManifest,
  usage: ComponentUsage,
  where: string
): UsageIssue[] {
  const issues: UsageIssue[] = [];
  for (const rule of manifest.validationRules ?? []) {
    switch (rule.kind) {
      case 'accessibleName': {
        if (accessibleNameRuleSatisfied(usage, rule)) break;
        issues.push({
          severity: 'error',
          message: formatRuleMessage(rule.message, where),
          fix: rule.fix,
        });
        break;
      }
      case 'nonEmpty': {
        const failing: string[] = [];
        for (const propPath of rule.props) {
          const resolution = resolveStaticPath(usage, propPath);
          if (resolution.state === 'unknown') continue;
          if (resolution.state === 'missing') {
            // A missing root prop is covered by required-prop checks; a
            // missing nested field inside a static object literal is empty.
            if (propPath.includes('.')) failing.push(propPath);
            continue;
          }
          if (staticNonEmpty(resolution.value) === false) failing.push(propPath);
        }
        if (failing.length > 0) {
          issues.push({
            severity: 'error',
            message: formatRuleMessage(rule.message, where, failing),
            fix: rule.fix,
          });
        }
        break;
      }
      case 'conflict': {
        if (
          evaluatePredicate(usage, rule.when) === true &&
          evaluatePredicate(usage, rule.other) === true
        ) {
          issues.push({
            severity: 'error',
            message: formatRuleMessage(rule.message, where),
            fix: rule.fix,
          });
        }
        break;
      }
      case 'requiresWhen': {
        if (evaluatePredicate(usage, rule.when) !== true) break;
        // Unknown required values are assumed satisfied to avoid false positives.
        if (evaluatePredicate(usage, rule.require) === false) {
          issues.push({
            severity: 'error',
            message: formatRuleMessage(rule.message, where),
            fix: rule.fix,
          });
        }
        break;
      }
      case 'minimum': {
        const resolution = resolveStaticPath(usage, rule.prop);
        if (
          resolution.state === 'value' &&
          typeof resolution.value === 'number' &&
          resolution.value < rule.min
        ) {
          issues.push({
            severity: 'error',
            message: formatRuleMessage(rule.message, where),
            fix: rule.fix,
          });
        }
        break;
      }
      case 'nonEmptyChildren': {
        if (!childrenStaticallyEmpty(usage)) break;
        issues.push({
          severity: 'error',
          message: formatRuleMessage(rule.message, where),
          fix: rule.fix,
        });
        break;
      }
      default: {
        // Exhaustive check: a new rule kind must be handled here.
        const exhaustive: never = rule;
        throw new Error(`Unhandled validation rule: ${JSON.stringify(exhaustive)}`);
      }
    }
  }
  return issues;
}

/** Validate every usage of one component in a single source string. */
function validateComponentUsage(
  manifest: RegistryManifest,
  code: string,
  usageTag?: string
): ComponentValidation {
  const issues: UsageIssue[] = [];
  const exportName = exportNameOf(manifest);
  const tagName = usageTag ?? exportName;
  const schemaByName = new Map((manifest.props ?? []).map((prop) => [prop.name, prop]));
  const documentedProps = [...schemaByName.keys()].filter((name) => name !== 'children');
  const secondaryProps = new Set(
    (manifest.secondaryExports ?? []).flatMap((entry) => entry.props)
  );

  const usages = findComponentUsages(code, tagName);
  if (usages.length === 0 && code.includes(tagName)) {
    issues.push({
      severity: 'warning',
      message: `Found "${tagName}" in code but not as a JSX element; verify it is used as <${tagName} ... />.`,
      fix: `Replace the text reference with a rendered element, for example <${tagName} />.`,
    });
  }
  if (usages.length === 0) {
    issues.push({
      severity: 'error',
      message: `No <${tagName}> usage found in the provided code.`,
      fix: `Render the component as <${tagName} ... /> in this file.`,
    });
  }

  for (const [index, usage] of usages.entries()) {
    const where = usages.length > 1 ? `usage #${index + 1}` : 'usage';

    for (const attribute of usage.attributes) {
      const schema = schemaByName.get(attribute.name);
      if (!schema) {
        // Spread props cannot be validated; native HTML attributes are
        // inherited through ...props and are intentionally not in manifests.
        if (attribute.name === '...' || isNativeAttribute(attribute.name)) continue;
        const suggestion = closestMatch(attribute.name, documentedProps);
        issues.push({
          severity: 'error',
          message: `Unknown prop "${attribute.name}" on <${tagName}> (${where}). This prop does not exist in the manifest.`,
          fix: suggestion
            ? `Rename "${attribute.name}" to "${suggestion}" on <${tagName}>.`
            : `Remove "${attribute.name}". Documented props: ${documentedProps.slice(0, 8).join(', ')}${documentedProps.length > 8 ? ', ...' : ''}.`,
        });
        continue;
      }

      if (
        schema.enum &&
        attribute.value !== undefined &&
        // Template placeholders such as side="${side}" in docs samples are dynamic.
        !attribute.value.includes('${') &&
        !schema.enum.includes(attribute.value)
      ) {
        const suggestion = closestMatch(attribute.value, schema.enum);
        issues.push({
          severity: 'error',
          message: `Invalid value "${attribute.value}" for prop "${attribute.name}" on <${tagName}> (${where}). Allowed values: ${schema.enum.join(', ')}.`,
          fix: suggestion
            ? `Set ${attribute.name}="${suggestion}" (nearest allowed value; allowed: ${schema.enum.join(', ')}).`
            : `Set ${attribute.name} to one of: ${schema.enum.join(', ')}.`,
        });
      }
    }

    const missingRequired = (manifest.props ?? [])
      .filter((prop) => prop.required)
      .filter((prop) => {
        // Spreads make presence unknowable: `{...post}` may supply any prop.
        if (usage.attributes.some((attribute) => attribute.name === '...')) return false;
        // Props owned by a secondary export (Sidebar inside app-shell) are not
        // required on the primary component.
        if (secondaryProps.has(prop.name)) return false;
        if (prop.name === 'children') {
          return !usage.hasChildren && !usage.attributes.some((a) => a.name === prop.name);
        }
        return !usage.attributes.some((a) => a.name === prop.name);
      });

    if (missingRequired.length > 0) {
      const names = missingRequired.map((prop) => `"${prop.name}"`);
      const fixes = missingRequired.map(
        (prop) => `${prop.name}${prop.type ? ` (${prop.type})` : ''}`
      );
      issues.push({
        severity: 'error',
        message: `Missing required prop(s) on <${tagName}> (${where}): ${names.join(', ')}.`,
        fix: `Add ${fixes.join(', ')} to <${tagName}>.`,
      });
    }

    if (isIconSize(usage) && !hasAccessibleName(usage)) {
      issues.push({
        severity: 'error',
        message: `Icon-only <${tagName}> has no accessible name (${where}). Screen readers announce an unlabeled button.`,
        fix: `Add aria-label="Describe the action" (or visible text) to <${tagName}>. A tooltip does not replace the accessible name.`,
      });
    }

    issues.push(...evaluateValidationRules(manifest, usage, where));
  }

  return {
    componentId: manifest.id,
    exportName,
    usageCount: usages.length,
    valid: issues.filter((issue) => issue.severity === 'error').length === 0 && usages.length > 0,
    issues,
  };
}

/** PascalCase JSX tags in a file, deduplicated and in first-seen order. */
function findJsxTagNames(code: string): string[] {
  const seen = new Set<string>();
  const tags: string[] = [];
  const pattern = /<([A-Z][A-Za-z0-9_]*(?:\.[A-Z][A-Za-z0-9_]*)*)/g;
  let match = pattern.exec(code);
  while (match) {
    const name = match[1];
    if (
      !isInsideComment(code, match.index) &&
      !isInsideStringLiteral(code, match.index) &&
      !isInsideTemplateLiteral(code, match.index) &&
      !isGenericTypeArgument(code, match.index)
    ) {
      if (!seen.has(name)) {
        seen.add(name);
        tags.push(name);
      }
    }
    match = pattern.exec(code);
  }
  return tags;
}

/**
 * PascalCase components the file defines or imports from a non-Slipstream
 * module. A local `Button` or `Icon` shares a name with the library export but
 * is not that component, so whole-tree validation must skip it.
 */
function findLocalComponentNames(code: string): Set<string> {
  const names = new Set<string>();
  for (const match of code.matchAll(/(?:function|class)\s+([A-Z][A-Za-z0-9_]*)\s*[(<{]/g)) {
    names.add(match[1]);
  }
  for (const match of code.matchAll(/(?:const|let|var)\s+([A-Z][A-Za-z0-9_]*)\s*=/g)) {
    names.add(match[1]);
  }
  for (const match of code.matchAll(/import\s+([^;]+?)\s+from\s+['"]([^'"]+)['"]/g)) {
    const [, clause, source] = match;
    if (source.startsWith('@slipstream-ui/')) continue;
    const defaultImport = /^([A-Z][A-Za-z0-9_]*)/.exec(clause);
    if (defaultImport) names.add(defaultImport[1]);
    const braces = /\{([^}]*)\}/.exec(clause);
    if (!braces) continue;
    for (const part of braces[1].split(',')) {
      const pieces = part.trim().split(/\s+as\s+/);
      const local = (pieces[1] ?? pieces[0]).trim();
      if (/^[A-Z][A-Za-z0-9_]*$/.test(local)) names.add(local);
    }
  }
  return names;
}

<<<<<<< HEAD
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> feat/validate-usage-namespaces
/** Escape a tag name for use inside a RegExp (namespace tags contain dots). */
function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Namespace imports from Slipstream packages: import * as UI from '@slipstream-ui/core'. */
function findNamespaceImports(code: string): Set<string> {
  const namespaces = new Set<string>();
  for (const match of code.matchAll(
    /import\s+\*\s+as\s+([A-Z][A-Za-z0-9_]*)\s+from\s+['"](@slipstream-ui\/[^'"]+)['"]/g
  )) {
    namespaces.add(match[1]);
  }
  return namespaces;
}

<<<<<<< HEAD
=======
>>>>>>> feat/validate-usage-aliases
=======
>>>>>>> feat/validate-usage-namespaces
/**
 * Named imports from Slipstream packages, keyed by the local name. An alias
 * such as `import { Button as PrimaryButton }` makes `<PrimaryButton>` a
 * library component even though the tag differs from the export name.
 */
function findLibraryAliases(code: string): Map<string, string> {
  const aliases = new Map<string, string>();
  for (const match of code.matchAll(/import\s+([^;]+?)\s+from\s+['"](@slipstream-ui\/[^'"]+)['"]/g)) {
    const braces = /\{([^}]*)\}/.exec(match[1]);
    if (!braces) continue;
    for (const part of braces[1].split(',')) {
      const pieces = part.trim().split(/\s+as\s+/);
      if (pieces.length !== 2) continue;
      const [exported, local] = pieces.map((piece) => piece.trim());
      if (/^[A-Z][A-Za-z0-9_]*$/.test(local) && /^[A-Z][A-Za-z0-9_]*$/.test(exported)) {
        aliases.set(local, exported);
      }
    }
  }
  return aliases;
}

=======
>>>>>>> fix/validate-usage-real-files
function readSources(args: Record<string, unknown> | undefined): SourceFile[] {
  const raw = args?.files;
  if (!Array.isArray(raw) || raw.length === 0) return [];
  return raw
    .filter((entry): entry is Record<string, unknown> => typeof entry === 'object' && entry !== null)
    .map((entry, index) => ({
      path: typeof entry.path === 'string' ? entry.path : `file-${index + 1}.tsx`,
      code: typeof entry.code === 'string' ? entry.code : '',
    }));
}

export const validateUsageTool: McpTool = {
  definition: {
    name: 'validate_usage',
    description:
<<<<<<< HEAD
      'Validate generated JSX against Slipstream UI manifests before emitting it. Detects unknown (hallucinated) props and component names, invalid enum values, missing required props, icon-only controls without an accessible name, and manifest-declared state and accessibility invariants (missing accessible labels, empty text, contradictory state props, impossible counts) for static literal values, returning a concrete fix for each issue. Dynamic expressions are left unjudged. Unknown component tags that closely match a real export are reported with the nearest name. Pass componentId + code for one component, or files to validate a whole tree and infer every Slipstream component used in each file.',
=======
      'Validate generated JSX against Slipstream UI manifests before emitting it. Detects unknown (hallucinated) props and component names, invalid enum values, missing required props, and icon-only controls without an accessible name, and returns a concrete fix for each issue. Unknown component tags that closely match a real export are reported with the nearest name. Pass componentId + code for one component, or files to validate a whole tree and infer every Slipstream component used in each file.',
>>>>>>> fix/validator-benchmark-truth
    inputSchema: {
      type: 'object',
      properties: {
        componentId: { type: 'string', description: 'Kebab-case component ID, such as button or prompt-input. Use with code.' },
        code: { type: 'string', description: 'The JSX code to validate. Use with componentId.' },
        files: {
          type: 'array',
          description: 'Whole-tree mode: validate every Slipstream component found in each file. Requires path and code per entry.',
          items: {
            type: 'object',
            properties: {
              path: { type: 'string', description: 'File path, echoed in the results.' },
              code: { type: 'string', description: 'File contents.' },
            },
            required: ['path', 'code'],
          },
        },
      },
    },
  },
  handler: async (args) => {
    const sources = readSources(args);
    const componentId = typeof args?.componentId === 'string' ? args.componentId : undefined;
    const code = typeof args?.code === 'string' ? args.code : undefined;

    if (sources.length > 0) {
      const byExportName = new Map<string, RegistryManifest>();
      for (const manifest of loadRegistry()) {
        byExportName.set(exportNameOf(manifest), manifest);
      }

      let errors = 0;
      let warnings = 0;
      let componentsChecked = 0;
      const skippedTags = new Set<string>();
      const exportNames = [...byExportName.keys()];

      const files = sources.map((file) => {
        const results: ComponentValidation[] = [];
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> fix/validator-benchmark-truth
        const fileIssues: UsageIssue[] = [];
        const localNames = findLocalComponentNames(file.code);
        const aliases = findLibraryAliases(file.code);
<<<<<<< HEAD
<<<<<<< HEAD
        const namespaces = findNamespaceImports(file.code);
        for (const tag of findJsxTagNames(file.code)) {
          let exportName = aliases.get(tag) ?? tag;
          if (exportName.includes('.')) {
            const [namespace, member] = exportName.split('.');
            if (namespaces.has(namespace)) exportName = member;
          }
          const manifest = byExportName.get(exportName);
=======
        for (const tag of findJsxTagNames(file.code)) {
          const manifest = byExportName.get(aliases.get(tag) ?? tag);
>>>>>>> feat/validate-usage-aliases
=======
        const namespaces = findNamespaceImports(file.code);
        for (const tag of findJsxTagNames(file.code)) {
          let exportName = aliases.get(tag) ?? tag;
          if (exportName.includes('.')) {
            const [namespace, member] = exportName.split('.');
            if (namespaces.has(namespace)) exportName = member;
          }
          const manifest = byExportName.get(exportName);
>>>>>>> feat/validate-usage-namespaces
          if (!manifest || localNames.has(tag)) {
            // A tag that is not local and has no manifest is usually a
            // hallucinated component. Only report it when the name is close
            // to a real export, so genuinely custom globals stay quiet.
            const [namespace, member] = tag.includes('.')
              ? [tag.split('.')[0], tag.split('.').slice(1).join('.')]
              : [undefined, tag];
            const fromLocalNamespace = namespace ? !namespaces.has(namespace) : false;
            if (!manifest && !localNames.has(tag) && !fromLocalNamespace) {
              const suggestion = closestMatch(member, exportNames);
              if (suggestion && suggestion !== member) {
                fileIssues.push({
                  severity: 'error',
                  message: `Unknown component <${tag}>: no Slipstream manifest matches "${member}".`,
                  fix: `Rename <${tag}> to <${tag.replace(member, suggestion)}>. The nearest export is ${suggestion}.`,
                });
                errors += 1;
              }
            }
<<<<<<< HEAD
=======
        const localNames = findLocalComponentNames(file.code);
        for (const tag of findJsxTagNames(file.code)) {
          const manifest = byExportName.get(tag);
          if (!manifest || localNames.has(tag)) {
>>>>>>> fix/validate-usage-real-files
=======
>>>>>>> fix/validator-benchmark-truth
            skippedTags.add(tag);
            continue;
          }
          const result = validateComponentUsage(manifest, file.code, tag);
          componentsChecked += 1;
          for (const issue of result.issues) {
            if (issue.severity === 'error') errors += 1;
            else warnings += 1;
          }
          results.push(result);
        }
        return {
          path: file.path,
          valid: results.every((result) => result.valid) && fileIssues.length === 0,
          issues: fileIssues,
          components: results,
        };
      });

      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(
              {
                mode: 'tree',
                valid: errors === 0,
                fileCount: files.length,
                summary: {
                  files: files.length,
                  components: componentsChecked,
                  errors,
                  warnings,
                  skippedTags: [...skippedTags],
                },
                files,
              },
              null,
              2
            ),
          },
        ],
      };
    }

    if (!componentId) {
      throw new Error('Provide componentId + code, or files for whole-tree validation');
    }
    if (code === undefined) throw new Error('code is required');

    const manifest = getManifest(componentId);
    if (!manifest) throw new Error(`Component not found: ${componentId}`);

    const result = validateComponentUsage(manifest, code);

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(
            {
              componentId,
              valid: result.valid,
              usageCount: result.usageCount,
              issues: result.issues,
              antiPatternsToCheck: (manifest.antiPatterns ?? []).map((pattern) => ({
                title: pattern.title,
                explanation: pattern.explanation,
              })),
            },
            null,
            2
          ),
        },
      ],
    };
  },
};
