/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Command: amesio workspaces read-workspace-bookings
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.workspaces.listWorkspaceBookings
 */

/*
 * Module dependencies
 */

import { type Command } from 'commander';
import { Client, ClientV1WorkspacesReadWorkspaceBookingsCommand } from '@amesio/typescript/v1';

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
  "command": "workspaces read-workspace-bookings",
  "summary": "List bookings for a workspace (paginated)",
  "hasBody": false,
  "fields": [
    {
      "name": "workspaceId",
      "in": "params",
      "required": true,
      "type": "string"
    },
    {
      "name": "cursor",
      "in": "query",
      "required": false,
      "type": "string"
    },
    {
      "name": "limit",
      "in": "query",
      "required": false,
      "type": "integer"
    },
    {
      "name": "status",
      "in": "query",
      "required": false,
      "type": "string",
      "enum": [
        "requested",
        "held",
        "confirmed",
        "active",
        "completed",
        "cancelled",
        "no_show"
      ]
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
      "name": "staffId",
      "in": "query",
      "required": false,
      "type": "string"
    },
    {
      "name": "resourceId",
      "in": "query",
      "required": false,
      "type": "string"
    },
    {
      "name": "serviceTypeId",
      "in": "query",
      "required": false,
      "type": "string"
    },
    {
      "name": "clientId",
      "in": "query",
      "required": false,
      "type": "string"
    },
    {
      "name": "q",
      "in": "query",
      "required": false,
      "type": "string"
    },
    {
      "name": "updatedSince",
      "in": "query",
      "required": false,
      "type": "integer"
    },
    {
      "name": "externalRef",
      "in": "query",
      "required": false,
      "type": "string"
    }
  ]
};

/** Registers the `workspaces read-workspace-bookings` command under its resource group. */
export function register(group: Command): void {
  const command = group
    .command('read-workspace-bookings')
    .description("List bookings for a workspace (paginated)");
  command.requiredOption('--workspace-id <value>', "workspaceId");
  command.option('--cursor <value>', "cursor");
  command.option('--limit <value>', "limit");
  command.option('--status <value>', "status");
  command.option('--from <value>', "from");
  command.option('--to <value>', "to");
  command.option('--staff-id <value>', "staffId");
  command.option('--resource-id <value>', "resourceId");
  command.option('--service-type-id <value>', "serviceTypeId");
  command.option('--client-id <value>', "clientId");
  command.option('--q <value>', "q");
  command.option('--updated-since <value>', "updatedSince");
  command.option('--external-ref <value>', "externalRef");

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
        'cursor': options.cursor,
        'limit': options.limit,
        'status': options.status,
        'from': options.from,
        'to': options.to,
        'staffId': options.staffId,
        'resourceId': options.resourceId,
        'serviceTypeId': options.serviceTypeId,
        'clientId': options.clientId,
        'q': options.q,
        'updatedSince': options.updatedSince,
        'externalRef': options.externalRef,
      });
    }

    const client = new Client(clientOptions(context));

    await execute(client, new ClientV1WorkspacesReadWorkspaceBookingsCommand(input as unknown as ConstructorParameters<typeof ClientV1WorkspacesReadWorkspaceBookingsCommand>[0]), context);
  });
}

function pruneUndefined(object: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(Object.entries(object).filter(([, value]) => value !== undefined));
}
