/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Command: amesio staff read-time-off
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.staff.listStaffTimeOff
 */

/*
 * Module dependencies
 */

import { type Command } from 'commander';
import { Client, ClientV1StaffReadTimeOffCommand } from '@amesio/typescript/v1';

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
  "command": "staff read-time-off",
  "summary": "List the time off the calling app wrote",
  "hasBody": false,
  "fields": [
    {
      "name": "workspaceId",
      "in": "params",
      "required": true,
      "type": "string"
    },
    {
      "name": "from",
      "in": "query",
      "required": true,
      "type": "string"
    },
    {
      "name": "to",
      "in": "query",
      "required": true,
      "type": "string"
    }
  ]
};

/** Registers the `staff read-time-off` command under its resource group. */
export function register(group: Command): void {
  const command = group
    .command('read-time-off')
    .description("List the time off the calling app wrote");
  command.requiredOption('--workspace-id <value>', "workspaceId");
  command.requiredOption('--from <value>', "from");
  command.requiredOption('--to <value>', "to");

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
        'from': options.from,
        'to': options.to,
      });
    }

    const client = new Client(clientOptions(context));

    await execute(client, new ClientV1StaffReadTimeOffCommand(input as unknown as ConstructorParameters<typeof ClientV1StaffReadTimeOffCommand>[0]), context);
  });
}

function pruneUndefined(object: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(Object.entries(object).filter(([, value]) => value !== undefined));
}
