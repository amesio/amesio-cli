/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Module dependencies
 */

import { readFileSync } from 'node:fs';

/*
 * Module types
 */

export type BodyOptions = {
  data?: string;
};

/*
 * Module
 */

function parseJson(raw: string, source: string): unknown {
  try {
    return JSON.parse(raw);
  } catch (error) {
    throw new Error(`Invalid JSON from ${source}: ${(error as Error).message}`);
  }
}

async function readStdin(): Promise<string> {
  const chunks: Buffer[] = [];

  for await (const chunk of process.stdin) {
    chunks.push(chunk as Buffer);
  }

  return Buffer.concat(chunks).toString('utf8');
}

/**
 * Resolves a request body for write operations, in precedence order:
 *
 *   1. an inline positional JSON argument
 *   2. `--data '<json>'` or `--data @file.json`
 *   3. JSON piped on stdin (only when stdin is not a TTY)
 *
 * Throws a friendly error rather than blocking on a TTY when a body is required
 * but none was supplied.
 */
export async function resolveBody(positional: string | undefined, options: BodyOptions): Promise<unknown> {
  if (positional !== undefined && positional !== '') {
    return parseJson(positional, 'argument');
  }

  if (options.data) {
    if (options.data.startsWith('@')) {
      const file = options.data.slice(1);

      return parseJson(readFileSync(file, 'utf8'), `file ${file}`);
    }

    return parseJson(options.data, '--data');
  }

  if (!process.stdin.isTTY) {
    const raw = (await readStdin()).trim();

    if (raw) {
      return parseJson(raw, 'stdin');
    }
  }

  throw new Error(
    'This command requires a JSON body. Pipe it on stdin, pass it as an argument, or use --data <json|@file>.',
  );
}
