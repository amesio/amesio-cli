/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Command: amesio webhooks read-many
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.webhooks.listWebhookSubscriptions
 */

/*
 * Module dependencies
 */

import { type Command } from 'commander';
import { Client, ClientV1WebhooksReadManyCommand } from '@amesio/typescript/v1';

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
  "command": "webhooks read-many",
  "summary": "List all webhook subscriptions",
  "hasBody": false,
  "fields": [
    {
      "name": "workspaceId",
      "in": "query",
      "required": false,
      "type": "string"
    }
  ]
};

/** Registers the `webhooks read-many` command under its resource group. */
export function register(group: Command): void {
  const command = group
    .command('read-many')
    .description("List all webhook subscriptions");
  command.option('--workspace-id <value>', "workspaceId");

  command.action(async () => {
    const options = command.optsWithGlobals();
    const context = resolveContext(options);

    let input: Record<string, unknown>;

    if (context.interactive) {
      const { runInteractive } = await import('../../../runtime/interactive');

      input = await runInteractive(SPEC);
    } else {
      input = {};
      input.query = pruneUndefined({
        'workspaceId': options.workspaceId,
      });
    }

    const client = new Client(clientOptions(context));

    await execute(client, new ClientV1WebhooksReadManyCommand(input as unknown as ConstructorParameters<typeof ClientV1WebhooksReadManyCommand>[0]), context);
  });
}

function pruneUndefined(object: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(Object.entries(object).filter(([, value]) => value !== undefined));
}
