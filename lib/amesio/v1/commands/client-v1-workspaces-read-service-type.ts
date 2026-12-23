/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Command: amesio workspaces read-service-type
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.workspaces.readServiceType
 */

/*
 * Module dependencies
 */

import { type Command } from 'commander';
import { Client, ClientV1WorkspacesReadServiceTypeCommand } from '@amesio/typescript/v1';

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
  "command": "workspaces read-service-type",
  "summary": "Read one service",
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
      "in": "params",
      "required": true,
      "type": "string"
    }
  ]
};

/** Registers the `workspaces read-service-type` command under its resource group. */
export function register(group: Command): void {
  const command = group
    .command('read-service-type')
    .description("Read one service");
  command.requiredOption('--workspace-id <value>', "workspaceId");
  command.requiredOption('--service-type-id <value>', "serviceTypeId");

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
        'serviceTypeId': options.serviceTypeId,
      };
    }

    const client = new Client(clientOptions(context));

    await execute(client, new ClientV1WorkspacesReadServiceTypeCommand(input as unknown as ConstructorParameters<typeof ClientV1WorkspacesReadServiceTypeCommand>[0]), context);
  });
}
