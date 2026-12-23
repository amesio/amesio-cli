/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Command: amesio workspaces list-service-types
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.workspaces.listServiceTypes
 */

/*
 * Module dependencies
 */

import { type Command } from 'commander';
import { Client, ClientV1WorkspacesListServiceTypesCommand } from '@amesio/typescript/v1';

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
  "command": "workspaces list-service-types",
  "summary": "List workspace service types",
  "hasBody": false,
  "fields": [
    {
      "name": "workspaceId",
      "in": "params",
      "required": true,
      "type": "string"
    }
  ]
};

/** Registers the `workspaces list-service-types` command under its resource group. */
export function register(group: Command): void {
  const command = group
    .command('list-service-types')
    .description("List workspace service types");
  command.requiredOption('--workspace-id <value>', "workspaceId");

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
    }

    const client = new Client(clientOptions(context));

    await execute(client, new ClientV1WorkspacesListServiceTypesCommand(input as unknown as ConstructorParameters<typeof ClientV1WorkspacesListServiceTypesCommand>[0]), context);
  });
}
