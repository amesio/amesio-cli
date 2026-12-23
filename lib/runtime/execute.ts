/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Module dependencies
 */

import { type GlobalContext } from './context';
import { render, type SdkResult } from './output';

/*
 * Module types
 */

/** Minimal structural view of an SDK client — the CLI only needs `send`. */
export type SdkClient = {
  send: (command: unknown) => Promise<SdkResult>;
};

/*
 * Module
 */

/**
 * Sends a prepared SDK command and renders its result. Transport-level errors
 * (no HTTP response) are reported to stderr with a non-zero exit code; HTTP
 * error responses are rendered by `render` with a status-derived exit code.
 */
export async function execute(client: SdkClient, command: unknown, context: GlobalContext): Promise<void> {
  try {
    const result = await client.send(command);

    render(result, context);
  } catch (error) {
    process.stderr.write(`${(error as Error).message}\n`);
    process.exitCode = 1;
  }
}
