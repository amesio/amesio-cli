/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Command: amesio finance read-invoice-summary
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.finance.getWorkspaceInvoiceSummary
 */

/*
 * Module dependencies
 */

import { type Command } from 'commander';
import { Client, ClientV1FinanceReadInvoiceSummaryCommand } from '@amesio/typescript/v1';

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
  "command": "finance read-invoice-summary",
  "summary": "Get one workspace invoice without the payer",
  "hasBody": false,
  "fields": [
    {
      "name": "workspaceId",
      "in": "params",
      "required": true,
      "type": "string"
    },
    {
      "name": "invoiceId",
      "in": "params",
      "required": true,
      "type": "string"
    }
  ]
};

/** Registers the `finance read-invoice-summary` command under its resource group. */
export function register(group: Command): void {
  const command = group
    .command('read-invoice-summary')
    .description("Get one workspace invoice without the payer");
  command.requiredOption('--workspace-id <value>', "workspaceId");
  command.requiredOption('--invoice-id <value>', "invoiceId");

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
        'invoiceId': options.invoiceId,
      };
    }

    const client = new Client(clientOptions(context));

    await execute(client, new ClientV1FinanceReadInvoiceSummaryCommand(input as unknown as ConstructorParameters<typeof ClientV1FinanceReadInvoiceSummaryCommand>[0]), context);
  });
}
