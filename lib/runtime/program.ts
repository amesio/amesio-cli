/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Module dependencies
 */

import { Command } from 'commander';

/*
 * Module
 */

/**
 * Creates the root commander program for one executable, wiring the global
 * options every command inherits via `optsWithGlobals()`.
 */
export function createProgram(name: string, description: string): Command {
  const program = new Command();

  program
    .name(name)
    .description(description)
    .option('-e, --endpoint <url>', 'API base URL (default https://api.amesio.com, or AMESIO_API_URL)')
    .option('-k, --api-key <key>', 'workspace API key, sent as X-API-Key (or AMESIO_API_KEY)')
    .option('-t, --token <token>', 'OAuth access token, sent as Authorization: Bearer (or AMESIO_TOKEN)')
    .option('-H, --header <header...>', 'extra request header(s), e.g. -H "X-Foo: bar"')
    .option('--output <format>', 'output format: json | pretty | yaml')
    .option('--pretty', 'human-friendly output; lists render as a table')
    .option('-i, --interactive', 'collect inputs via interactive prompts')
    .enablePositionalOptions()
    .showHelpAfterError();

  return program;
}
