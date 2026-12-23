/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Command: amesio workspaces archive-client
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.workspaces.archiveClient
 */

/*
 * Module dependencies
 */

import { type Command } from 'commander';
import { Client, ClientV1WorkspacesArchiveClientCommand } from '@amesio/typescript/v1';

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
  "command": "workspaces archive-client",
  "summary": "Archive a client",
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

/** Registers the `workspaces archive-client` command under its resource group. */
export function register(group: Command): void {
  const command = group
    .command('archive-client')
    .description("Archive a client");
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

    await execute(client, new ClientV1WorkspacesArchiveClientCommand(input as unknown as ConstructorParameters<typeof ClientV1WorkspacesArchiveClientCommand>[0]), context);
  });
}
