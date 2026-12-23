/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Command: amesio workspaces read-workspace-booking
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.workspaces.readWorkspaceBooking
 */

/*
 * Module dependencies
 */

import { type Command } from 'commander';
import { Client, ClientV1WorkspacesReadWorkspaceBookingCommand } from '@amesio/typescript/v1';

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
  "command": "workspaces read-workspace-booking",
  "summary": "Read one booking of a workspace by ID",
  "hasBody": false,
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

/** Registers the `workspaces read-workspace-booking` command under its resource group. */
export function register(group: Command): void {
  const command = group
    .command('read-workspace-booking')
    .description("Read one booking of a workspace by ID");
  command.requiredOption('--workspace-id <value>', "workspaceId");
  command.requiredOption('--booking-id <value>', "bookingId");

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
        'workspaceId': options.workspaceId,
        'bookingId': options.bookingId,
      };
    }

    const client = new Client(clientOptions(context));

    await execute(client, new ClientV1WorkspacesReadWorkspaceBookingCommand(input as unknown as ConstructorParameters<typeof ClientV1WorkspacesReadWorkspaceBookingCommand>[0]), context);
  });
}
