/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Command: amesio workspaces update-client
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.workspaces.updateClient
 */

/*
 * Module dependencies
 */

import { type Command } from 'commander';
import { Client, ClientV1WorkspacesUpdateClientCommand } from '@amesio/typescript/v1';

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
  "command": "workspaces update-client",
  "summary": "Change a client",
  "hasBody": true,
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

/** Registers the `workspaces update-client` command under its resource group. */
export function register(group: Command): void {
  const command = group
    .command('update-client')
    .description("Change a client");
  command.requiredOption('--workspace-id <value>', "workspaceId");
  command.requiredOption('--client-id <value>', "clientId");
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
        'clientId': options.clientId,
      };
      input.body = await resolveBody(bodyArgument, options);
    }

    const client = new Client(clientOptions(context));

    await execute(client, new ClientV1WorkspacesUpdateClientCommand(input as unknown as ConstructorParameters<typeof ClientV1WorkspacesUpdateClientCommand>[0]), context);
  });
}
