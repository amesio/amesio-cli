/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Command: amesio webhooks create-one
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.webhooks.createWebhookSubscription
 */

/*
 * Module dependencies
 */

import { type Command } from 'commander';
import { Client, ClientV1WebhooksCreateOneCommand } from '@amesio/typescript/v1';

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
  "command": "webhooks create-one",
  "summary": "Create a webhook subscription",
  "hasBody": true,
  "fields": []
};

/** Registers the `webhooks create-one` command under its resource group. */
export function register(group: Command): void {
  const command = group
    .command('create-one')
    .description("Create a webhook subscription");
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
      input.body = await resolveBody(bodyArgument, options);
    }

    const client = new Client(clientOptions(context));

    await execute(client, new ClientV1WebhooksCreateOneCommand(input as unknown as ConstructorParameters<typeof ClientV1WebhooksCreateOneCommand>[0]), context);
  });
}
