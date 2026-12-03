/**
 * Converts a JSON value into TypeScript interfaces, Zod schemas, Go structs,
 * or Python Pydantic models. Pure client-side logic with zero dependencies.
 */

export type TypeTarget = 'typescript' | 'zod' | 'go' | 'pydantic';

export const typeTargets: Array<{ id: TypeTarget; label: string }> = [
  { id: 'typescript', label: 'TypeScript interfaces' },
  { id: 'zod', label: 'Zod schema' },
  { id: 'go', label: 'Go struct' },
  { id: 'pydantic', label: 'Python Pydantic v2' },
];

function toPascal(name: string): string {
  const cleaned = name
    .replace(/[^a-zA-Z0-9]+/g, ' ')
    .trim()
    .split(/\s+/)
    .map((part) => (part ? (part[0] ?? '').toUpperCase() + part.slice(1) : ''))
    .join('');
  if (!cleaned) return 'Item';
  return /^\d/.test(cleaned) ? `N${cleaned}` : cleaned;
}

function toSnake(name: string): string {
  return name
    .replace(/([a-z0-9])([A-Z])/g, '$1_$2')
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .toLowerCase() || 'field';
}

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

export function jsonToTypes(input: unknown, target: TypeTarget, rootName = 'Root'): string {
  const root = toPascal(rootName) || 'Root';
  if (target === 'typescript') return genTs(input, root);
  if (target === 'zod') return genZod(input, root);
  if (target === 'go') return genGo(input, root);
  return genPydantic(input, root);
}

function genTs(input: unknown, root: string): string {
  const blocks: string[] = [];
  const seen = new Set<string>();

  function infer(val: unknown, hint: string): string {
    if (val === null) return 'null';
    if (Array.isArray(val)) {
      if (val.length === 0) return 'unknown[]';
      const elemTypes = [...new Set(val.map((item) => infer(item, `${hint}Item`)))];
      return elemTypes.length === 1 ? `${elemTypes[0]}[]` : `(${elemTypes.join(' | ')})[]`;
    }
    if (isPlainObject(val)) {
      const name = uniqueName(toPascal(hint), seen);
      const lines = Object.entries(val).map(([k, v]) => {
        const safeKey = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(k) ? k : JSON.stringify(k);
        return `  ${safeKey}: ${infer(v, k)};`;
      });
      blocks.push(`export interface ${name} {\n${lines.join('\n')}\n}`);
      return name;
    }
    return typeof val;
  }

  const topType = infer(input, root);
  if (blocks.length === 0) return `export type ${root} = ${topType};`;
  return blocks.reverse().join('\n\n');
}

function genZod(input: unknown, root: string): string {
  function infer(val: unknown, indent: number): string {
    const pad = '  '.repeat(indent);
    if (val === null) return 'z.null()';
    if (Array.isArray(val)) {
      if (val.length === 0) return 'z.array(z.unknown())';
      return `z.array(${infer(val[0], indent)})`;
    }
    if (isPlainObject(val)) {
      const entries = Object.entries(val).map(([k, v]) => {
        const safeKey = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(k) ? k : JSON.stringify(k);
        return `${pad}  ${safeKey}: ${infer(v, indent + 1)},`;
      });
      return `z.object({\n${entries.join('\n')}\n${pad}})`;
    }
    if (typeof val === 'string') return 'z.string()';
    if (typeof val === 'number') return Number.isInteger(val) ? 'z.number().int()' : 'z.number()';
    if (typeof val === 'boolean') return 'z.boolean()';
    return 'z.unknown()';
  }

  return [
    `import { z } from 'zod';`,
    '',
    `export const ${root}Schema = ${infer(input, 0)};`,
    '',
    `export type ${root} = z.infer<typeof ${root}Schema>;`,
  ].join('\n');
}

function genGo(input: unknown, root: string): string {
  const blocks: string[] = [];
  const seen = new Set<string>();

  function infer(val: unknown, hint: string): string {
    if (val === null) return 'any';
    if (Array.isArray(val)) {
      if (val.length === 0) return '[]any';
      return `[]${infer(val[0], `${hint}Item`)}`;
    }
    if (isPlainObject(val)) {
      const name = uniqueName(toPascal(hint), seen);
      const lines = Object.entries(val).map(([k, v]) => {
        const field = toPascal(k);
        const type = infer(v, k);
        return `\t${field} ${type} \`json:"${k}"\``;
      });
      blocks.push(`type ${name} struct {\n${lines.join('\n')}\n}`);
      return name;
    }
    if (typeof val === 'string') return 'string';
    if (typeof val === 'number') return Number.isInteger(val) ? 'int64' : 'float64';
    if (typeof val === 'boolean') return 'bool';
    return 'any';
  }

  const topType = infer(input, root);
  if (blocks.length === 0) return `type ${root} = ${topType}`;
  return blocks.reverse().join('\n\n');
}

function genPydantic(input: unknown, root: string): string {
  const blocks: string[] = [];
  const seen = new Set<string>();
  let usesAny = false;
  let usesField = false;

  function infer(val: unknown, hint: string): string {
    if (val === null) {
      usesAny = true;
      return 'Any | None';
    }
    if (Array.isArray(val)) {
      if (val.length === 0) {
        usesAny = true;
        return 'list[Any]';
      }
      return `list[${infer(val[0], `${hint}Item`)}]`;
    }
    if (isPlainObject(val)) {
      const name = uniqueName(toPascal(hint), seen);
      const lines = Object.entries(val).map(([k, v]) => {
        const pyField = toSnake(k);
        const pyType = infer(v, k);
        if (pyField !== k) {
          usesField = true;
          return `    ${pyField}: ${pyType} = Field(alias=${JSON.stringify(k)})`;
        }
        return `    ${pyField}: ${pyType}`;
      });
      blocks.push(`class ${name}(BaseModel):\n${lines.join('\n') || '    pass'}`);
      return name;
    }
    if (typeof val === 'string') return 'str';
    if (typeof val === 'number') return Number.isInteger(val) ? 'int' : 'float';
    if (typeof val === 'boolean') return 'bool';
    usesAny = true;
    return 'Any';
  }

  infer(input, root);
  const imports = [
    usesAny ? 'from typing import Any' : null,
    usesField ? 'from pydantic import BaseModel, Field' : 'from pydantic import BaseModel',
  ].filter(Boolean);

  if (blocks.length === 0) {
    return `${imports.join('\n')}\n\n# Provide a JSON object at the root to generate a Pydantic model.`;
  }
  return `${imports.join('\n')}\n\n\n${blocks.join('\n\n\n')}`;
}

function uniqueName(base: string, seen: Set<string>): string {
  if (!seen.has(base)) {
    seen.add(base);
    return base;
  }
  let n = 2;
  while (seen.has(`${base}${n}`)) n += 1;
  const next = `${base}${n}`;
  seen.add(next);
  return next;
}
