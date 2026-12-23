/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Command: amesio webhooks delete-one
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.webhooks.deleteWebhookSubscription
 */

/*
 * Module dependencies
 */

import { type Command } from 'commander';
import { Client, ClientV1WebhooksDeleteOneCommand } from '@amesio/typescript/v1';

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
  "command": "webhooks delete-one",
  "summary": "Delete a webhook subscription",
  "hasBody": false,
  "fields": [
    {
      "name": "webhookId",
      "in": "params",
      "required": true,
      "type": "string"
    }
  ]
};

/** Registers the `webhooks delete-one` command under its resource group. */
export function register(group: Command): void {
  const command = group
    .command('delete-one')
    .description("Delete a webhook subscription");
  command.requiredOption('--webhook-id <value>', "webhookId");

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
    }

    const client = new Client(clientOptions(context));

    await execute(client, new ClientV1WebhooksDeleteOneCommand(input as unknown as ConstructorParameters<typeof ClientV1WebhooksDeleteOneCommand>[0]), context);
  });
}
