/**
 * COMPONENT_MANIFEST Schema
 * 
 * Every component in Slipstream UI ships a machine-readable manifest
 * that AI agents can read to understand how to use the component correctly.
 * 
 * This manifest contains:
 * - Component metadata (id, name, tier)
 * - Design intent and purpose
 * - Full prop schema with types, defaults, and constraints
 * - Usage examples (good and anti-patterns)
 * - Accessibility requirements
 * - Content guidelines for AI text generation
 * - Composition rules
 */

export type ComponentTier = 'atom' | 'molecule' | 'organism' | 'pattern';

export type PropSchema = {
  /** Property name */
  name: string;
  /** TypeScript type */
  type: string;
  /**
   * Default value (if any). Manifests are JSON, so values are limited to
   * strings, numbers, booleans, null, or JSON-serializable structures.
   */
  defaultValue?: string | number | boolean | null | unknown[];
  /** Whether the prop is required */
  required: boolean;
  /** Description of what the prop does */
  description: string;
  /** Allowed values for enums */
  enum?: string[];
  /** Example values */
  examples?: unknown[];
};

export type UsageExample = {
  /** Title for this example */
  title: string;
  /** Code example */
  code: string;
  /** Description of when to use this pattern */
  description?: string;
};

/**
 * An anti-pattern describes a misuse in prose rather than code: the title
 * names the mistake, the explanation says why it is wrong (and what to do
 * instead). `example` optionally shows the offending snippet.
 */
export type AntiPattern = {
  /** Short name of the anti-pattern */
  title: string;
  /** Why this usage is wrong and what to do instead */
  explanation: string;
  /** Optional snippet of the offending usage */
  example?: string;
};

export type AccessibilityRequirement = {
  /** A11y feature (e.g., "keyboard navigation", "screen reader support") */
  feature: string;
  /** How the component implements this */
  implementation: string;
  /** Any user requirements */
  userRequirements?: string;
};

export type ContentGuideline = {
  /** Type of content (e.g., "button text", "placeholder text") */
  contentType: string;
  /** Guidelines for AI when generating this content */
  guidelines: string[];
  /** Examples of good content */
  goodExamples?: string[];
  /** Examples to avoid */
  badExamples?: string[];
};

export type CompositionRule = {
  /** Related component that can be composed with this one */
  component: string;
  /** How they should be used together */
  relationship: string;
  /** Example composition */
  example?: string;
};

/** Static literal a validation predicate can compare against. */
export type ValidationLiteral = string | number | boolean | null;

export type ValidationValueType = 'string' | 'number' | 'boolean' | 'array' | 'object' | 'null';

/**
 * A predicate over a component prop (dot paths read nested object literals,
 * such as `toolCall.status`). Multiple operators on one predicate are ANDed.
 * Dynamic expressions are unknown and never trigger a violation unless a rule
 * explicitly requires presence.
 */
export type ValidationPredicate = {
  prop: string;
  equals?: ValidationLiteral;
  in?: ValidationLiteral[];
  present?: boolean;
  truthy?: boolean;
  falsy?: boolean;
  nonEmpty?: boolean;
  empty?: boolean;
  type?: ValidationValueType;
};

/**
 * Declarative static validation rules shipped in a manifest. They cover
 * invariants the type system and prop schema cannot express: accessible names,
 * empty text, contradictory state props and minimum counts. The validator
 * evaluates only static JSX literals; dynamic expressions are skipped.
 */
export type ValidationRule =
  | {
      kind: 'accessibleName';
      /** Props that supply an accessible name, e.g. title or label. */
      props?: string[];
      /** An id may reference a label rendered outside the snippet. */
      allowId?: boolean;
      /** Visible text, alt text or an expression child names the control. */
      allowChildren?: boolean;
      /** Descendant component tags that supply the name, e.g. DialogTitle. */
      descendants?: string[];
      message: string;
      fix: string;
    }
  | {
      kind: 'nonEmpty';
      /** Root or nested prop paths that must not be empty/whitespace when present. */
      props: string[];
      message: string;
      fix: string;
    }
  | {
      kind: 'conflict';
      when: ValidationPredicate;
      other: ValidationPredicate;
      message: string;
      fix: string;
    }
  | {
      kind: 'requiresWhen';
      when: ValidationPredicate;
      require: ValidationPredicate;
      message: string;
      fix: string;
    }
  | {
      kind: 'minimum';
      prop: string;
      min: number;
      message: string;
      fix: string;
    }
  | {
      kind: 'nonEmptyChildren';
      message: string;
      fix: string;
    };

export type ComponentManifest = {
  /** Unique component identifier (kebab-case) */
  id: string;
  /** Display name */
  name: string;
  /** Component tier in atomic design */
  tier: ComponentTier;
  /** One-line description of the component's purpose */
  description: string;
  /** Detailed design intent - why this component exists */
  designIntent: string;
  /** Full prop schema */
  props: PropSchema[];
  /** Good usage examples */
  examples: UsageExample[];
  /** Anti-patterns to avoid */
  antiPatterns?: AntiPattern[];
  /** Accessibility requirements */
  accessibility: AccessibilityRequirement[];
  /** Content guidelines for AI text generation */
  contentGuidelines?: ContentGuideline[];
  /** Composition rules with other components */
  compositionRules?: CompositionRule[];
  /** Static state and accessibility invariants evaluated by validate_usage */
  validationRules?: ValidationRule[];
  /** Related components */
  relatedComponents?: string[];
  /** Package this component belongs to */
  package: '@slipstream-ui/core' | '@slipstream-ui/ai';
  /** Import path */
  importPath: string;
  /** Version when this manifest was last updated */
  version: string;
};

/**
 * Type guard to check if an object is a valid ComponentManifest
 */
export function isComponentManifest(obj: unknown): obj is ComponentManifest {
  if (typeof obj !== 'object' || obj === null) return false;
  const record = obj as Record<string, unknown>;
  return (
    typeof record.id === 'string' &&
    typeof record.name === 'string' &&
    typeof record.tier === 'string' &&
    typeof record.description === 'string' &&
    typeof record.designIntent === 'string' &&
    Array.isArray(record.props) &&
    Array.isArray(record.examples) &&
    Array.isArray(record.accessibility) &&
    typeof record.package === 'string' &&
    typeof record.importPath === 'string' &&
    typeof record.version === 'string'
  );
}
