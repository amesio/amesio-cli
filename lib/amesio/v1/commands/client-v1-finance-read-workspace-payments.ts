/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Command: amesio finance read-workspace-payments
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.finance.listWorkspacePayments
 */

/*
 * Module dependencies
 */

import { type Command } from 'commander';
import { Client, ClientV1FinanceReadWorkspacePaymentsCommand } from '@amesio/typescript/v1';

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
  "command": "finance read-workspace-payments",
  "summary": "List a workspace's payments (paginated)",
  "hasBody": false,
  "fields": [
    {
      "name": "workspaceId",
      "in": "params",
      "required": true,
      "type": "string"
    },
    {
      "name": "status",
      "in": "query",
      "required": false,
      "type": "string",
      "enum": [
        "pending",
        "paid",
        "refunded",
        "failed"
      ]
    },
    {
      "name": "start",
      "in": "query",
      "required": false,
      "type": "string"
    },
    {
      "name": "end",
      "in": "query",
      "required": false,
      "type": "string"
    },
    {
      "name": "cursor",
      "in": "query",
      "required": false,
      "type": "string"
    },
    {
      "name": "limit",
      "in": "query",
      "required": false,
      "type": "integer"
    }
  ]
};

/** Registers the `finance read-workspace-payments` command under its resource group. */
export function register(group: Command): void {
  const command = group
    .command('read-workspace-payments')
    .description("List a workspace's payments (paginated)");
  command.requiredOption('--workspace-id <value>', "workspaceId");
  command.option('--status <value>', "status");
  command.option('--start <value>', "start");
  command.option('--end <value>', "end");
  command.option('--cursor <value>', "cursor");
  command.option('--limit <value>', "limit");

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
        'status': options.status,
        'start': options.start,
        'end': options.end,
        'cursor': options.cursor,
        'limit': options.limit,
      });
    }

    const client = new Client(clientOptions(context));

    await execute(client, new ClientV1FinanceReadWorkspacePaymentsCommand(input as unknown as ConstructorParameters<typeof ClientV1FinanceReadWorkspacePaymentsCommand>[0]), context);
  });
}

function pruneUndefined(object: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(Object.entries(object).filter(([, value]) => value !== undefined));
}
