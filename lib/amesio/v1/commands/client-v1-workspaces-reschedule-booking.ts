/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Command: amesio workspaces reschedule-booking
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.workspaces.rescheduleBooking
 */

/*
 * Module dependencies
 */

import { type Command } from 'commander';
import { Client, ClientV1WorkspacesRescheduleBookingCommand } from '@amesio/typescript/v1';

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
  "command": "workspaces reschedule-booking",
  "summary": "Move a booking to a new range",
  "hasBody": true,
  "fields": [
    {
      "name": "workspaceId",
      "in": "params",
      "required": true,
      "type": "string"
    },
    {
      "name": "bookingId",
      "in": "params",
      "required": true,
      "type": "string"
    }
  ]
};

/** Registers the `workspaces reschedule-booking` command under its resource group. */
export function register(group: Command): void {
  const command = group
    .command('reschedule-booking')
    .description("Move a booking to a new range");
  command.requiredOption('--workspace-id <value>', "workspaceId");
  command.requiredOption('--booking-id <value>', "bookingId");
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
        'workspaceId': options.workspaceId,
        'bookingId': options.bookingId,
      };
      input.body = await resolveBody(bodyArgument, options);
    }

    const client = new Client(clientOptions(context));

    await execute(client, new ClientV1WorkspacesRescheduleBookingCommand(input as unknown as ConstructorParameters<typeof ClientV1WorkspacesRescheduleBookingCommand>[0]), context);
  });
}
