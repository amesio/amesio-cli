/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Command: amesio workspaces read-client
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.workspaces.readWorkspaceClient
 */

/*
 * Module dependencies
 */

import { type Command } from 'commander';
import { Client, ClientV1WorkspacesReadClientCommand } from '@amesio/typescript/v1';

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
  "command": "workspaces read-client",
  "summary": "Read a workspace client by ID",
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
    }
  ]
};

/** Registers the `workspaces read-client` command under its resource group. */
export function register(group: Command): void {
  const command = group
    .command('read-client')
    .description("Read a workspace client by ID");
  command.requiredOption('--workspace-id <value>', "workspaceId");
  command.requiredOption('--client-id <value>', "clientId");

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
    }

    const client = new Client(clientOptions(context));

    await execute(client, new ClientV1WorkspacesReadClientCommand(input as unknown as ConstructorParameters<typeof ClientV1WorkspacesReadClientCommand>[0]), context);
  });
}
