# @amesio/cli

[![npm](https://img.shields.io/npm/v/@amesio/cli)](https://www.npmjs.com/package/@amesio/cli)

Official Amesio command-line interface. One executable per API surface, each a
thin wrapper over the Amesio TypeScript SDK:

| Binary | API surface | SDK package |
| --- | --- | --- |
| `amesio` | `public` | `@amesio/typescript` |

📖 **[Documentation](https://amesio.com/business/docs/sdks/cli)** · 📦 **[NPM](https://www.npmjs.com/package/@amesio/cli)**

## Install

```bash
npm install --global @amesio/cli
```

## Quick start

Every API endpoint is a `<resource> <action>` command. Path, query and header
parameters are flags; request bodies are piped in, passed inline, or read from a
file.

```bash
# A workspace API key, sent as X-API-Key (or pass --api-key per call).
export AMESIO_API_KEY="<your-api-key>"

# Who the key is: its workspace and its scopes.
amesio users whoami

# A workspace's bookings, a page at a time: pass the answer's nextCursor back
# as --cursor until it is null.
amesio workspaces read-workspace-bookings --workspace-id <workspace-id> --limit 25 --pretty
amesio workspaces read-workspace-bookings --workspace-id <workspace-id> --cursor <next-cursor>

# Every command takes --help; JSON goes to stdout by default.
amesio --help
amesio workspaces read-workspace-bookings --help
```

## Global options

- `-e, --endpoint <url>` — API base URL (default `https://api.amesio.com`, or `AMESIO_API_URL`).
- `-k, --api-key <key>` — workspace API key, sent as `X-API-Key` (or `AMESIO_API_KEY`).
- `-t, --token <token>` — OAuth access token, sent as `Authorization: Bearer` (or `AMESIO_TOKEN`).
- `-H, --header <header...>` — extra request headers, e.g. `-H "Idempotency-Key: 4f1c…"`.
- `--pretty` — human-friendly output; list responses render as a table.
- `--output <json|pretty|yaml>` — explicit output format.
- `-i, --interactive` — collect inputs via prompts.

## Authentication

Send one credential: an API key (`--api-key` or `AMESIO_API_KEY`) for your own
workspace, or an app's OAuth access token (`--token` or `AMESIO_TOKEN`). A flag
beats the environment; two flags, or both variables and no flag, are refused.
An API key cannot book, move or cancel a booking, charge, or add a client:
those take an app's access token.

## Exit codes and errors

A 2xx answer's body goes to stdout and exits 0. Any other answer's body goes
to stderr, in the same format, and exits 4 for a 4xx or 5 for a 5xx. A
request that got no answer (a network failure) prints its error to stderr and
exits 1.

## Telemetry

Every request this CLI sends carries an `X-User-Agent` header naming the CLI
and the TypeScript SDK it runs on, with their versions, for example
`amesio-cli/1.0.0` followed by the SDK's own `amesio-typescript` product.
Nothing else about the machine it runs on is collected: never host names,
internal IP addresses, directory paths, environment variables, installed
package lists, the language or runtime version, the operating system or the
user.

Amesio uses this header only for maintaining API compatibility, debugging, and
planning SDK deprecations. It keeps only aggregate counts per software name and
version, never stored with your account, API key or IP address. See the
[Privacy Policy](https://amesio.com/legal/privacy).

To turn it off, set the environment variable `AMESIO_TELEMETRY_DISABLED=1`
(`true` works too).

## License

[Apache 2.0](https://github.com/amesio/amesio-cli/blob/main/LICENSE)
