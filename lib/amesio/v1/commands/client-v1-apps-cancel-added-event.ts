/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Command: amesio apps cancel-added-event
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.apps.cancelAddedEvent
 */

/*
 * Module dependencies
 */

import { type Command } from 'commander';
import { Client, ClientV1AppsCancelAddedEventCommand } from '@amesio/typescript/v1';

import {
  clientOptions,
  execute,
  resolveContext,
} from '../../../runtime';
import { type CommandSpec } from '../../../runtime/interactive';

/*
 * Module
 */

const SPEC: CommandSpec = {
  "command": "apps cancel-added-event",
  "summary": "Cancel an event the app added",
  "hasBody": false,
  "fields": [
    {
      "name": "externalRef",
      "in": "params",
      "required": true,
      "type": "string"
    }
  ]
};

/** Registers the `apps cancel-added-event` command under its resource group. */
export function register(group: Command): void {
  const command = group
    .command('cancel-added-event')
    .description("Cancel an event the app added");
  command.requiredOption('--external-ref <value>', "externalRef");

  command.action(async () => {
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
    }

    const client = new Client(clientOptions(context));

    await execute(client, new ClientV1AppsCancelAddedEventCommand(input as unknown as ConstructorParameters<typeof ClientV1AppsCancelAddedEventCommand>[0]), context);
  });
}
