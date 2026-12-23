/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Command: amesio webhooks read-deliveries
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.webhooks.listWebhookDeliveries
 */

/*
 * Module dependencies
 */

import { type Command } from 'commander';
import { Client, ClientV1WebhooksReadDeliveriesCommand } from '@amesio/typescript/v1';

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
  "command": "webhooks read-deliveries",
  "summary": "List the delivery history of a webhook subscription (paginated)",
  "hasBody": false,
  "fields": [
    {
      "name": "webhookId",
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

/** Registers the `webhooks read-deliveries` command under its resource group. */
export function register(group: Command): void {
  const command = group
    .command('read-deliveries')
    .description("List the delivery history of a webhook subscription (paginated)");
  command.requiredOption('--webhook-id <value>', "webhookId");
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
        'webhookId': options.webhookId,
      };
      input.query = pruneUndefined({
        'cursor': options.cursor,
        'limit': options.limit,
      });
    }

    const client = new Client(clientOptions(context));

    await execute(client, new ClientV1WebhooksReadDeliveriesCommand(input as unknown as ConstructorParameters<typeof ClientV1WebhooksReadDeliveriesCommand>[0]), context);
  });
}

function pruneUndefined(object: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(Object.entries(object).filter(([, value]) => value !== undefined));
}
