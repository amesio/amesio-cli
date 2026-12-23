/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Command: amesio workspaces read-client-bookings
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.workspaces.listWorkspaceClientBookings
 */

/*
 * Module dependencies
 */

import { type Command } from 'commander';
import { Client, ClientV1WorkspacesReadClientBookingsCommand } from '@amesio/typescript/v1';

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
  "command": "workspaces read-client-bookings",
  "summary": "List a client's bookings",
  "hasBody": false,
  "fields": [
    {
      "name": "workspaceId",
      "in": "params",
      "required": true,
      "type": "string"
    },
    {
      "name": "clientId",
      "in": "params",
      "required": true,
      "type": "string"
    },
    {
      "name": "limit",
      "in": "query",
      "required": false,
      "type": "integer"
    },
    {
      "name": "cursor",
      "in": "query",
      "required": false,
      "type": "string"
    }
  ]
};

/** Registers the `workspaces read-client-bookings` command under its resource group. */
export function register(group: Command): void {
  const command = group
    .command('read-client-bookings')
    .description("List a client's bookings");
  command.requiredOption('--workspace-id <value>', "workspaceId");
  command.requiredOption('--client-id <value>', "clientId");
  command.option('--limit <value>', "limit");
  command.option('--cursor <value>', "cursor");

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
        'clientId': options.clientId,
      };
      input.query = pruneUndefined({
        'limit': options.limit,
        'cursor': options.cursor,
      });
    }

    const client = new Client(clientOptions(context));

    await execute(client, new ClientV1WorkspacesReadClientBookingsCommand(input as unknown as ConstructorParameters<typeof ClientV1WorkspacesReadClientBookingsCommand>[0]), context);
  });
}

function pruneUndefined(object: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(Object.entries(object).filter(([, value]) => value !== undefined));
}
