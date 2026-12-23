/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Command: amesio webhooks replay-delivery
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.webhooks.replayWebhookDelivery
 */

/*
 * Module dependencies
 */

import { type Command } from 'commander';
import { Client, ClientV1WebhooksReplayDeliveryCommand } from '@amesio/typescript/v1';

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
  "command": "webhooks replay-delivery",
  "summary": "Send a past delivery to the subscription again",
  "hasBody": false,
  "fields": [
    {
      "name": "webhookId",
      "in": "params",
      "required": true,
      "type": "string"
    },
    {
      "name": "deliveryId",
      "in": "params",
      "required": true,
      "type": "string"
    }
  ]
};

/** Registers the `webhooks replay-delivery` command under its resource group. */
export function register(group: Command): void {
  const command = group
    .command('replay-delivery')
    .description("Send a past delivery to the subscription again");
  command.requiredOption('--webhook-id <value>', "webhookId");
  command.requiredOption('--delivery-id <value>', "deliveryId");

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
        'deliveryId': options.deliveryId,
      };
    }

    const client = new Client(clientOptions(context));

    await execute(client, new ClientV1WebhooksReplayDeliveryCommand(input as unknown as ConstructorParameters<typeof ClientV1WebhooksReplayDeliveryCommand>[0]), context);
  });
}
