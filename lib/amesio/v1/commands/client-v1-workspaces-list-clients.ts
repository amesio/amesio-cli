/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Command: amesio workspaces list-clients
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.workspaces.listWorkspaceClients
 */

/*
 * Module dependencies
 */

import { type Command } from 'commander';
import { Client, ClientV1WorkspacesListClientsCommand } from '@amesio/typescript/v1';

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
  "command": "workspaces list-clients",
  "summary": "List workspace clients",
  "hasBody": false,
  "fields": [
    {
      "name": "workspaceId",
      "in": "params",
      "required": true,
      "type": "string"
    },
    {
      "name": "q",
      "in": "query",
      "required": false,
      "type": "string"
    },
    {
      "name": "tag",
      "in": "query",
      "required": false,
      "type": "string"
    },
    {
      "name": "lastSeen",
      "in": "query",
      "required": false,
      "type": "string",
      "enum": [
        "30d",
        "90d",
        "older",
        "never"
      ]
    },
    {
      "name": "email",
      "in": "query",
      "required": false,
      "type": "string"
    },
    {
      "name": "phone",
      "in": "query",
      "required": false,
      "type": "string"
    },
    {
      "name": "externalRef",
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
    },
    {
      "name": "includeUnconfirmed",
      "in": "query",
      "required": false,
      "type": "string"
    }
  ]
};

/** Registers the `workspaces list-clients` command under its resource group. */
export function register(group: Command): void {
  const command = group
    .command('list-clients')
    .description("List workspace clients");
  command.requiredOption('--workspace-id <value>', "workspaceId");
  command.option('--q <value>', "q");
  command.option('--tag <value>', "tag");
  command.option('--last-seen <value>', "lastSeen");
  command.option('--email <value>', "email");
  command.option('--phone <value>', "phone");
  command.option('--external-ref <value>', "externalRef");
  command.option('--updated-since <value>', "updatedSince");
  command.option('--limit <value>', "limit");
  command.option('--cursor <value>', "cursor");
  command.option('--include-unconfirmed <value>', "includeUnconfirmed");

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
        'q': options.q,
        'tag': options.tag,
        'lastSeen': options.lastSeen,
        'email': options.email,
        'phone': options.phone,
        'externalRef': options.externalRef,
        'updatedSince': options.updatedSince,
        'limit': options.limit,
        'cursor': options.cursor,
        'includeUnconfirmed': options.includeUnconfirmed,
      });
    }

    const client = new Client(clientOptions(context));

    await execute(client, new ClientV1WorkspacesListClientsCommand(input as unknown as ConstructorParameters<typeof ClientV1WorkspacesListClientsCommand>[0]), context);
  });
}

function pruneUndefined(object: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(Object.entries(object).filter(([, value]) => value !== undefined));
}
