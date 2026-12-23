/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Command: amesio staff upsert-time-off
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.staff.upsertStaffTimeOff
 */

/*
 * Module dependencies
 */

import { type Command } from 'commander';
import { Client, ClientV1StaffUpsertTimeOffCommand } from '@amesio/typescript/v1';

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
  "command": "staff upsert-time-off",
  "summary": "Write a staff member's time off under the app's own reference",
  "hasBody": true,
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

/** Registers the `staff upsert-time-off` command under its resource group. */
export function register(group: Command): void {
  const command = group
    .command('upsert-time-off')
    .description("Write a staff member's time off under the app's own reference");
  command.requiredOption('--workspace-id <value>', "workspaceId");
  command.requiredOption('--member-id <value>', "memberId");
  command.requiredOption('--external-ref <value>', "externalRef");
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
        'memberId': options.memberId,
        'externalRef': options.externalRef,
      };
      input.body = await resolveBody(bodyArgument, options);
    }

    const client = new Client(clientOptions(context));

    await execute(client, new ClientV1StaffUpsertTimeOffCommand(input as unknown as ConstructorParameters<typeof ClientV1StaffUpsertTimeOffCommand>[0]), context);
  });
}
