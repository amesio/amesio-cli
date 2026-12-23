/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Entry point for the `amesio` executable (Amesio public API).
 *
 * No `#!` line here: every build (Dockerfile.build, scripts/build.mjs) adds it
 * as an esbuild banner, and esbuild also keeps an entry's own, so the bundle
 * would start with two and fail to parse.
 */

import { createProgram } from '../runtime';
import { register as registerV1 } from '../amesio/v1';

const program = createProgram(
  'amesio',
  'Amesio public API command-line interface',
);

program.version('1.0.8');

registerV1(program);

program.parseAsync(process.argv).catch((error: unknown) => {
  process.stderr.write(`${(error as Error).message}\n`);
  process.exit(1);
});
