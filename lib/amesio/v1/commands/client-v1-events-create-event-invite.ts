/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Command: amesio events create-event-invite
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.events.createEventInvite
 */

/*
 * Module dependencies
 */

import { type Command } from 'commander';
import { Client, ClientV1EventsCreateEventInviteCommand } from '@amesio/typescript/v1';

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
  "command": "events create-event-invite",
  "summary": "Invite a user to an event",
  "hasBody": true,
  "fields": [
    {
      "name": "eventId",
      "in": "params",
      "required": true,
      "type": "string"
    }
  ]
};

/** Registers the `events create-event-invite` command under its resource group. */
export function register(group: Command): void {
  const command = group
    .command('create-event-invite')
    .description("Invite a user to an event");
  command.requiredOption('--event-id <value>', "eventId");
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
        'eventId': options.eventId,
      };
      input.body = await resolveBody(bodyArgument, options);
    }

    const client = new Client(clientOptions(context));

    await execute(client, new ClientV1EventsCreateEventInviteCommand(input as unknown as ConstructorParameters<typeof ClientV1EventsCreateEventInviteCommand>[0]), context);
  });
}
