/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Command: amesio webhooks read-one
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.webhooks.getWebhookSubscription
 */

/*
 * Module dependencies
 */

import { type Command } from 'commander';
import { Client, ClientV1WebhooksReadOneCommand } from '@amesio/typescript/v1';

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
  "command": "webhooks read-one",
  "summary": "Get a webhook subscription by ID",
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

/** Registers the `webhooks read-one` command under its resource group. */
export function register(group: Command): void {
  const command = group
    .command('read-one')
    .description("Get a webhook subscription by ID");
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

    await execute(client, new ClientV1WebhooksReadOneCommand(input as unknown as ConstructorParameters<typeof ClientV1WebhooksReadOneCommand>[0]), context);
  });
}
