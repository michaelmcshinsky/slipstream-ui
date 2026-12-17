#!/usr/bin/env node
/**
 * Validates the published manifest contract against its JSON Schema:
 *
 * - every source manifest (packages/{core,ai}/src/manifests/*.manifest.json)
 * - every generated registry payload that references
 *   https://slipstreamui.com/schemas/manifest-v1.json through `$schema`
 * - the schema file exists at the matching public path
 *
 * Uses a tiny dependency-free JSON Schema subset evaluator covering the
 * keywords in manifest-v1.json ($ref, oneOf, anyOf, allOf, type, const, enum,
 * required, properties, additionalProperties, items, minItems, minProperties).
 * A few mutated fixtures are checked first so a broken evaluator cannot pass
 * silently.
 *
 * Run: pnpm check:schema (also part of validate:manifests / CI).
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(__dirname, '..');
const SCHEMA_PATH = path.join(ROOT, 'apps', 'docs', 'public', 'schemas', 'manifest-v1.json');

type JsonSchema = boolean | JsonSchemaObject;
type JsonSchemaObject = {
  $id?: string;
  $ref?: string;
  $defs?: Record<string, JsonSchema>;
  oneOf?: JsonSchema[];
  anyOf?: JsonSchema[];
  allOf?: JsonSchema[];
  type?: string;
  const?: unknown;
  enum?: unknown[];
  required?: string[];
  properties?: Record<string, JsonSchema>;
  additionalProperties?: boolean;
  items?: JsonSchema;
  minItems?: number;
  minProperties?: number;
};
type JsonValue = null | boolean | number | string | JsonValue[] | { [key: string]: JsonValue };

function isRecord(value: unknown): value is Record<string, JsonValue> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function deepEqual(left: unknown, right: unknown): boolean {
  if (left === right) return true;
  if (Array.isArray(left) && Array.isArray(right)) {
    return left.length === right.length && left.every((item, index) => deepEqual(item, right[index]));
  }
  if (isRecord(left) && isRecord(right)) {
    const leftKeys = Object.keys(left);
    const rightKeys = Object.keys(right);
    return (
      leftKeys.length === rightKeys.length &&
      leftKeys.every((key) => Object.prototype.hasOwnProperty.call(right, key) && deepEqual(left[key], right[key]))
    );
  }
  return false;
}

function matchesType(value: unknown, type: string): boolean {
  switch (type) {
    case 'object':
      return typeof value === 'object' && value !== null && !Array.isArray(value);
    case 'array':
      return Array.isArray(value);
    case 'string':
      return typeof value === 'string';
    case 'number':
      return typeof value === 'number' && Number.isFinite(value);
    case 'integer':
      return typeof value === 'number' && Number.isInteger(value);
    case 'boolean':
      return typeof value === 'boolean';
    case 'null':
      return value === null;
    default:
      return false;
  }
}

function resolveRef(root: JsonSchemaObject, ref: string): JsonSchema {
  if (!ref.startsWith('#/$defs/')) throw new Error(`Unsupported $ref: ${ref}`);
  const name = ref.slice('#/$defs/'.length);
  const target = root.$defs?.[name];
  if (target === undefined) throw new Error(`Unknown $ref: ${ref}`);
  return target;
}

function validateNode(
  root: JsonSchemaObject,
  schema: JsonSchema,
  value: unknown,
  pathLabel: string
): string[] {
  if (schema === true) return [];
  if (schema === false) return [`${pathLabel}: no value is allowed here`];

  const errors: string[] = [];
  if (schema.$ref) {
    errors.push(...validateNode(root, resolveRef(root, schema.$ref), value, pathLabel));
  }
  if (schema.oneOf) {
    const branchResults = schema.oneOf.map((branch) => validateNode(root, branch, value, pathLabel));
    const passing = branchResults.filter((branchErrors) => branchErrors.length === 0);
    if (passing.length !== 1) {
      if (passing.length === 0) {
        const best = branchResults.slice().sort((left, right) => left.length - right.length)[0] ?? [];
        errors.push(...(best.length > 0 ? best : [`${pathLabel}: value does not match any allowed shape`]));
      } else {
        errors.push(`${pathLabel}: value matches more than one shape in oneOf`);
      }
    }
  }
  if (schema.anyOf) {
    const branchResults = schema.anyOf.map((branch) => validateNode(root, branch, value, pathLabel));
    if (!branchResults.some((branchErrors) => branchErrors.length === 0)) {
      const best = branchResults.slice().sort((left, right) => left.length - right.length)[0] ?? [];
      errors.push(...(best.length > 0 ? best : [`${pathLabel}: value does not match any allowed shape`]));
    }
  }
  if (schema.allOf) {
    for (const branch of schema.allOf) {
      errors.push(...validateNode(root, branch, value, pathLabel));
    }
  }
  if (schema.type !== undefined && !matchesType(value, schema.type)) {
    errors.push(`${pathLabel}: expected ${schema.type}, received ${Array.isArray(value) ? 'array' : value === null ? 'null' : typeof value}`);
    return errors;
  }
  if (schema.const !== undefined && !deepEqual(value, schema.const)) {
    errors.push(`${pathLabel}: expected ${JSON.stringify(schema.const)}, received ${JSON.stringify(value)}`);
  }
  if (schema.enum !== undefined && !schema.enum.some((entry) => deepEqual(entry, value))) {
    errors.push(`${pathLabel}: expected one of ${schema.enum.map((entry) => JSON.stringify(entry)).join(', ')}`);
  }
  if (isRecord(value)) {
    const keys = Object.keys(value);
    for (const requiredKey of schema.required ?? []) {
      if (!Object.prototype.hasOwnProperty.call(value, requiredKey)) {
        errors.push(`${pathLabel}: missing required property "${requiredKey}"`);
      }
    }
    if (schema.minProperties !== undefined && keys.length < schema.minProperties) {
      errors.push(`${pathLabel}: expected at least ${schema.minProperties} properties, received ${keys.length}`);
    }
    const properties = schema.properties ?? {};
    for (const key of keys) {
      const childPath = `${pathLabel}.${key}`;
      const propertySchema = properties[key];
      if (propertySchema === undefined) {
        if (schema.additionalProperties === false) {
          errors.push(`${pathLabel}: unexpected property "${key}"`);
        }
      } else {
        errors.push(...validateNode(root, propertySchema, value[key], childPath));
      }
    }
  }
  if (Array.isArray(value)) {
    if (schema.minItems !== undefined && value.length < schema.minItems) {
      errors.push(`${pathLabel}: expected at least ${schema.minItems} items, received ${value.length}`);
    }
    if (schema.items !== undefined) {
      value.forEach((item, index) => {
        errors.push(...validateNode(root, schema.items as JsonSchema, item, `${pathLabel}[${index}]`));
      });
    }
  }
  return errors;
}

function validate(schema: JsonSchemaObject, value: unknown): string[] {
  return validateNode(schema, schema, value, '$');
}

function main(): void {
  const schema = JSON.parse(fs.readFileSync(SCHEMA_PATH, 'utf8')) as JsonSchemaObject;
  const schemaId = typeof schema.$id === 'string' ? schema.$id : '';
  if (!schemaId) throw new Error('manifest-v1.json has no $id');
  const publicRelativePath = new URL(schemaId).pathname.replace(/^\//, '');
  if (publicRelativePath !== 'schemas/manifest-v1.json') {
    throw new Error(`Schema $id path "${publicRelativePath}" does not match apps/docs/public/schemas/manifest-v1.json`);
  }

  const manifests: { label: string; data: JsonValue }[] = [];
  for (const pkg of ['core', 'ai']) {
    const dir = path.join(ROOT, 'packages', pkg, 'src', 'manifests');
    for (const file of fs.readdirSync(dir).filter((entry) => entry.endsWith('.manifest.json')).sort()) {
      manifests.push({
        label: path.relative(ROOT, path.join(dir, file)),
        data: JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8')) as JsonValue,
      });
    }
  }

  const registryDir = path.join(ROOT, 'apps', 'docs', 'public', 'registry');
  const payloads: { label: string; data: JsonValue }[] = [];
  for (const file of fs.readdirSync(registryDir).filter((entry) => entry.endsWith('.json')).sort()) {
    const filePath = path.join(registryDir, file);
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8')) as JsonValue;
    if (isRecord(data) && '$schema' in data) {
      payloads.push({ label: path.relative(ROOT, filePath), data });
    }
  }
  if (payloads.length === 0) {
    throw new Error('No registry payloads with $schema found. Run pnpm generate:registry first.');
  }

  // Self-checks: reject malformed validation rules, unknown manifest props and
  // a payload pointing at a different schema URL.
  const fixture = manifests[0]?.data;
  const registryFixture = payloads.find((payload) => isRecord(payload.data) && payload.data.type === 'registry:component')?.data;
  if (!isRecord(fixture) || !isRecord(registryFixture)) {
    throw new Error('Schema self-check fixtures are missing');
  }
  const badRule = { ...fixture, validationRules: [{ kind: 'not-a-rule', message: 'x', fix: 'y' }] };
  const badExtra = { ...fixture, notAManifestField: true };
  const badSchemaUrl = { ...registryFixture, $schema: 'https://example.com/other.json' };
  const selfChecks: [string, unknown, boolean][] = [
    ['rejects unknown validation rule kind', badRule, false],
    ['rejects unknown top-level manifest field', badExtra, false],
    ['rejects registry payload with mismatched $schema', badSchemaUrl, false],
    ['accepts a real source manifest', fixture, true],
    ['accepts a real registry payload', registryFixture, true],
  ];
  for (const [label, value, expectedValid] of selfChecks) {
    const valid = validate(schema, value).length === 0;
    if (valid !== expectedValid) {
      console.error(`Schema evaluator self-check failed: ${label} (got ${valid ? 'valid' : 'invalid'})`);
      process.exit(1);
    }
  }

  const failures: string[] = [];
  for (const target of manifests) {
    for (const error of validate(schema, target.data)) failures.push(`${target.label} ${error}`);
  }
  for (const target of payloads) {
    for (const error of validate(schema, target.data)) failures.push(`${target.label} ${error}`);
  }

  if (failures.length > 0) {
    console.error(`JSON Schema check failed for ${failures.length} issue(s):\n`);
    for (const failure of failures.slice(0, 60)) console.error(`- ${failure}`);
    if (failures.length > 60) console.error(`... and ${failures.length - 60} more`);
    process.exit(1);
  }

  const manifestsWithRules = manifests.filter(
    (entry) => isRecord(entry.data) && Array.isArray(entry.data.validationRules) && entry.data.validationRules.length > 0
  ).length;
  console.log(
    `JSON Schema check passed: ${manifests.length} source manifests (${manifestsWithRules} with validation rules) and ${payloads.length} registry payloads validate against ${schemaId}.`
  );
}

main();
