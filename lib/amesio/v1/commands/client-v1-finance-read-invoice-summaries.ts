/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Command: amesio finance read-invoice-summaries
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.finance.listWorkspaceInvoiceSummaries
 */

/*
 * Module dependencies
 */

import { type Command } from 'commander';
import { Client, ClientV1FinanceReadInvoiceSummariesCommand } from '@amesio/typescript/v1';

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
  "command": "finance read-invoice-summaries",
  "summary": "List a workspace's invoices without the payer (paginated)",
  "hasBody": false,
  "fields": [
    {
      "name": "workspaceId",
      "in": "params",
      "required": true,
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

/** Registers the `finance read-invoice-summaries` command under its resource group. */
export function register(group: Command): void {
  const command = group
    .command('read-invoice-summaries')
    .description("List a workspace's invoices without the payer (paginated)");
  command.requiredOption('--workspace-id <value>', "workspaceId");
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
        'cursor': options.cursor,
        'limit': options.limit,
      });
    }

    const client = new Client(clientOptions(context));

    await execute(client, new ClientV1FinanceReadInvoiceSummariesCommand(input as unknown as ConstructorParameters<typeof ClientV1FinanceReadInvoiceSummariesCommand>[0]), context);
  });
}

function pruneUndefined(object: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(Object.entries(object).filter(([, value]) => value !== undefined));
}
