/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Command: amesio apps update-added-event
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.apps.updateAddedEvent
 */

/*
 * Module dependencies
 */

import { type Command } from 'commander';
import { Client, ClientV1AppsUpdateAddedEventCommand } from '@amesio/typescript/v1';

import {
  clientOptions,
  execute,
  resolveBody,
  resolveContext,
} from '../../../runtime';
import { type CommandSpec } from '../../../runtime/interactive';

/*
 * Module
 */

const SPEC: CommandSpec = {
  "command": "apps update-added-event",
  "summary": "Change an event the app added",
  "hasBody": true,
  "fields": [
    {
      "name": "externalRef",
      "in": "params",
      "required": true,
      "type": "string"
    }
  ]
};

/** Registers the `apps update-added-event` command under its resource group. */
export function register(group: Command): void {
  const command = group
    .command('update-added-event')
    .description("Change an event the app added");
  command.requiredOption('--external-ref <value>', "externalRef");
  command.argument('[body]', 'JSON request body (or pipe stdin / use --data)');
  command.option('--data <json|@file>', 'request body as inline JSON or @file');

  command.action(async (bodyArgument?: string) => {
    const options = command.optsWithGlobals();
    const context = resolveContext(options);

    let input: Record<string, unknown>;

    if (context.interactive) {
      const { runInteractive } = await import('../../../runtime/interactive');

      input = await runInteractive(SPEC);
    } else {
      input = {};
      input.params = {
        'externalRef': options.externalRef,
      };
      input.body = await resolveBody(bodyArgument, options);
    }

    const client = new Client(clientOptions(context));

    await execute(client, new ClientV1AppsUpdateAddedEventCommand(input as unknown as ConstructorParameters<typeof ClientV1AppsUpdateAddedEventCommand>[0]), context);
  });
}
