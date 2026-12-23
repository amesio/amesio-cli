/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Command: amesio workspaces read-workspace-staff
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.workspaces.listWorkspaceStaff
 */

/*
 * Module dependencies
 */

import { type Command } from 'commander';
import { Client, ClientV1WorkspacesReadWorkspaceStaffCommand } from '@amesio/typescript/v1';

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
  "command": "workspaces read-workspace-staff",
  "summary": "List the members of a workspace",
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

/** Registers the `workspaces read-workspace-staff` command under its resource group. */
export function register(group: Command): void {
  const command = group
    .command('read-workspace-staff')
    .description("List the members of a workspace");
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

    await execute(client, new ClientV1WorkspacesReadWorkspaceStaffCommand(input as unknown as ConstructorParameters<typeof ClientV1WorkspacesReadWorkspaceStaffCommand>[0]), context);
  });
}
