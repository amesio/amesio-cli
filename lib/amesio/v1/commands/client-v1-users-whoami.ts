/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Command: amesio users whoami
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.users.whoAmI
 */

/*
 * Module dependencies
 */

import { type Command } from 'commander';
import { Client, ClientV1UsersWhoamiCommand } from '@amesio/typescript/v1';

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
  "command": "users whoami",
  "summary": "Get the authenticated user identity",
  "hasBody": false,
  "fields": []
};

/** Registers the `users whoami` command under its resource group. */
export function register(group: Command): void {
  const command = group
    .command('whoami')
    .description("Get the authenticated user identity");

  command.action(async () => {
    const options = command.optsWithGlobals();
    const context = resolveContext(options);

    let input: Record<string, unknown>;

    if (context.interactive) {
      const { runInteractive } = await import('../../../runtime/interactive');

      input = await runInteractive(SPEC);
    } else {
      input = {};
    }

    const client = new Client(clientOptions(context));

    await execute(client, new ClientV1UsersWhoamiCommand(input as unknown as ConstructorParameters<typeof ClientV1UsersWhoamiCommand>[0]), context);
  });
}
