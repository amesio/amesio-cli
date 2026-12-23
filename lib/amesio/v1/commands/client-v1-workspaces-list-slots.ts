/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Command: amesio workspaces list-slots
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.workspaces.listWorkspaceSlots
 */

/*
 * Module dependencies
 */

import { type Command } from 'commander';
import { Client, ClientV1WorkspacesListSlotsCommand } from '@amesio/typescript/v1';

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
  "command": "workspaces list-slots",
  "summary": "List the times a service can be booked",
  "hasBody": false,
  "fields": [
    {
      "name": "workspaceId",
      "in": "params",
      "required": true,
      "type": "string"
    },
    {
      "name": "serviceTypeId",
      "in": "query",
      "required": true,
      "type": "string"
    },
    {
      "name": "staffId",
      "in": "query",
      "required": false,
      "type": "string"
    },
    {
      "name": "from",
      "in": "query",
      "required": false,
      "type": "string"
    },
    {
      "name": "to",
      "in": "query",
      "required": false,
      "type": "string"
    },
    {
      "name": "limit",
      "in": "query",
      "required": false,
      "type": "integer"
    }
  ]
};

/** Registers the `workspaces list-slots` command under its resource group. */
export function register(group: Command): void {
  const command = group
    .command('list-slots')
    .description("List the times a service can be booked");
  command.requiredOption('--workspace-id <value>', "workspaceId");
  command.requiredOption('--service-type-id <value>', "serviceTypeId");
  command.option('--staff-id <value>', "staffId");
  command.option('--from <value>', "from");
  command.option('--to <value>', "to");
  command.option('--limit <value>', "limit");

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
      };
      input.query = pruneUndefined({
        'serviceTypeId': options.serviceTypeId,
        'staffId': options.staffId,
        'from': options.from,
        'to': options.to,
        'limit': options.limit,
      });
    }

    const client = new Client(clientOptions(context));

    await execute(client, new ClientV1WorkspacesListSlotsCommand(input as unknown as ConstructorParameters<typeof ClientV1WorkspacesListSlotsCommand>[0]), context);
  });
}

function pruneUndefined(object: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(Object.entries(object).filter(([, value]) => value !== undefined));
}
