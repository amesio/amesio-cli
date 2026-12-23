/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Command: amesio staff remove-time-off
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.staff.removeStaffTimeOff
 */

/*
 * Module dependencies
 */

import { type Command } from 'commander';
import { Client, ClientV1StaffRemoveTimeOffCommand } from '@amesio/typescript/v1';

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
  "command": "staff remove-time-off",
  "summary": "Withdraw time off the app wrote",
  "hasBody": false,
  "fields": [
    {
      "name": "workspaceId",
      "in": "params",
      "required": true,
      "type": "string"
    },
    {
      "name": "memberId",
      "in": "params",
      "required": true,
      "type": "string"
    },
    {
      "name": "externalRef",
      "in": "params",
      "required": true,
      "type": "string"
    }
  ]
};

/** Registers the `staff remove-time-off` command under its resource group. */
export function register(group: Command): void {
  const command = group
    .command('remove-time-off')
    .description("Withdraw time off the app wrote");
  command.requiredOption('--workspace-id <value>', "workspaceId");
  command.requiredOption('--member-id <value>', "memberId");
  command.requiredOption('--external-ref <value>', "externalRef");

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
        'memberId': options.memberId,
        'externalRef': options.externalRef,
      };
    }

    const client = new Client(clientOptions(context));

    await execute(client, new ClientV1StaffRemoveTimeOffCommand(input as unknown as ConstructorParameters<typeof ClientV1StaffRemoveTimeOffCommand>[0]), context);
  });
}
