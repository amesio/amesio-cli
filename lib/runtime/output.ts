/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Module dependencies
 */

import { stringify as toYaml } from 'yaml';

import { type GlobalContext } from './context';
import { renderTable } from './table';

/*
 * Module types
 */

/** The discriminated response envelope returned by the SDK `Client.send`. */
export type SdkResult = {
  success: boolean;
  statusCode: string;
  headers: unknown;
  body: unknown;
};

/*
 * Module
 */

const LIST_KEYS = ['items', 'data', 'results', 'records'];

/**
 * Finds a renderable list inside a response body: either a top-level array or a
 * common paginated envelope (`{ items: [...] }`, `{ data: [...] }`, ...).
 */
function extractList(body: unknown): Record<string, unknown>[] | null {
  if (Array.isArray(body)) {
    return body as Record<string, unknown>[];
  }

  if (body && typeof body === 'object') {
    for (const key of LIST_KEYS) {
      const value = (body as Record<string, unknown>)[key];

      if (Array.isArray(value)) {
        return value as Record<string, unknown>[];
      }
    }
  }

  return null;
}

function prettyValue(value: unknown): string {
  if (value === null || value === undefined) {
    return '';
  }

  if (typeof value !== 'object') {
    return String(value);
  }

  return Object.entries(value as Record<string, unknown>)
    .map(([key, val]) => `${key}: ${typeof val === 'object' ? JSON.stringify(val) : String(val)}`)
    .join('\n');
}

/** Maps an HTTP failure status onto a process exit code. */
function exitCodeFor(statusCode: string): number {
  const code = Number(statusCode);

  if (code >= 500) {
    return 5;
  }

  if (code >= 400) {
    return 4;
  }

  return 1;
}

/**
 * Renders an SDK result: success bodies to stdout, failures to stderr with a
 * non-zero exit code. JSON by default; `--pretty` renders lists as a table and
 * objects as key/value pairs; `--output yaml` emits YAML.
 */
export function render(result: SdkResult, context: GlobalContext): void {
  const stream = result.success ? process.stdout : process.stderr;

  if (context.output === 'json') {
    stream.write(`${JSON.stringify(result.body, null, 2)}\n`);
  } else if (context.output === 'yaml') {
    stream.write(toYaml(result.body));
  } else {
    const list = extractList(result.body);

    stream.write(list ? `${renderTable(list)}\n` : `${prettyValue(result.body)}\n`);
  }

  if (!result.success) {
    process.exitCode = exitCodeFor(result.statusCode);
  }
}
