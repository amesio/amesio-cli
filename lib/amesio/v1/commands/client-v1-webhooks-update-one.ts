/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Command: amesio webhooks update-one
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.webhooks.updateWebhookSubscription
 */

/*
 * Module dependencies
 */

import { type Command } from 'commander';
import { Client, ClientV1WebhooksUpdateOneCommand } from '@amesio/typescript/v1';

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
  "command": "webhooks update-one",
  "summary": "Partial update of a webhook subscription",
  "hasBody": true,
  "fields": [
    {
      "name": "webhookId",
      "in": "params",
      "required": true,
      "type": "string"
    }
  ]
};

/** Registers the `webhooks update-one` command under its resource group. */
export function register(group: Command): void {
  const command = group
    .command('update-one')
    .description("Partial update of a webhook subscription");
  command.requiredOption('--webhook-id <value>', "webhookId");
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
        'webhookId': options.webhookId,
      };
      input.body = await resolveBody(bodyArgument, options);
    }

    const client = new Client(clientOptions(context));

    await execute(client, new ClientV1WebhooksUpdateOneCommand(input as unknown as ConstructorParameters<typeof ClientV1WebhooksUpdateOneCommand>[0]), context);
  });
}
