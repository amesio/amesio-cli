/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Bundles each CLI executable into a self-contained Node ESM script. The
 * sibling @amesio/typescript* SDKs and ink/commander/... stay external and are
 * resolved from the installed dependencies at runtime.
 */

import { chmodSync } from 'node:fs';

import { build } from 'esbuild';

const BINS = [
  "amesio"
];

await Promise.all(BINS.map(async (bin) => {
  const outfile = `dist/bin/${bin}.js`;

  await build({
    entryPoints: [`lib/bin/${bin}.ts`],
    outfile,
    bundle: true,
    platform: 'node',
    format: 'esm',
    target: 'node20',
    packages: 'external',
    jsx: 'automatic',
    banner: { js: '#!/usr/bin/env node' },
  });

  chmodSync(outfile, 0o755);
}));
