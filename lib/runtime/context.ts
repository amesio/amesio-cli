/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Module types
 */

/** Supported output renderings. */
export type OutputFormat = 'json' | 'pretty' | 'yaml';

/** Resolved global invocation context, shared by every command. */
export type GlobalContext = {
  endpoint: string;
  apiKey?: string;
  token?: string;
  output: OutputFormat;
  interactive: boolean;
  headers: Record<string, string>;
};

/*
 * Module
 */

const DEFAULT_ENDPOINT = 'https://api.amesio.com';

/**
 * How the CLI names itself to the API: the product the TypeScript client puts
 * in front of its own in `X-User-Agent`, so a call reads as the CLI on the SDK
 * rather than as the SDK alone.
 */
export const USER_AGENT_PRODUCTS = ['amesio-cli/1.0.8'];

/** Parses repeated `--header "Key: Value"` (or `Key=Value`) flags into a map. */
function parseHeaders(values: unknown): Record<string, string> {
  if (!Array.isArray(values)) {
    return {};
  }

  const headers: Record<string, string> = {};

  for (const entry of values) {
    const text = String(entry);
    const separator = text.includes(':') ? ':' : '=';
    const index = text.indexOf(separator);

    if (index > 0) {
      headers[text.slice(0, index).trim()] = text.slice(index + 1).trim();
    }
  }

  return headers;
}

/**
 * The one credential a call sends. A flag beats the environment, so
 * `--token` works in a shell that exports `AMESIO_API_KEY`; two flags, or two
 * variables and no flag, are refused rather than guessed between.
 */
function resolveCredential(options: Record<string, unknown>): Pick<GlobalContext, 'apiKey' | 'token'> {
  const apiKeyFlag = (options.apiKey as string | undefined) || undefined;
  const tokenFlag = (options.token as string | undefined) || undefined;

  if (apiKeyFlag && tokenFlag) {
    throw new Error('Pass either --api-key or --token, not both.');
  }

  if (apiKeyFlag || tokenFlag) {
    return {
      apiKey: apiKeyFlag,
      token: tokenFlag,
    };
  }

  const apiKey = process.env.AMESIO_API_KEY || undefined;
  const token = process.env.AMESIO_TOKEN || undefined;

  if (apiKey && token) {
    throw new Error('Both AMESIO_API_KEY and AMESIO_TOKEN are set: unset one, or pass --api-key or --token.');
  }

  return {
    apiKey,
    token,
  };
}

/**
 * Resolves the global context from commander's merged options, falling back to
 * environment variables and then built-in defaults.
 */
export function resolveContext(options: Record<string, unknown>): GlobalContext {
  const endpoint = (options.endpoint as string) || process.env.AMESIO_API_URL || DEFAULT_ENDPOINT;
  const { apiKey, token } = resolveCredential(options);
  const interactive = Boolean(options.interactive);
  const headers = parseHeaders(options.header);

  const explicit = options.output as OutputFormat | undefined;
  const output: OutputFormat = explicit || (options.pretty ? 'pretty' : 'json');

  return { endpoint, apiKey, token, output, interactive, headers };
}

/**
 * Builds the request headers: any explicit `--header` flags plus the
 * credential, an API key as `X-API-Key` or an access token as
 * `Authorization: Bearer`. Endpoints without an authorizer ignore it
 * server-side.
 */
export function requestHeaders(context: GlobalContext): Record<string, string> {
  const headers: Record<string, string> = { ...context.headers };

  if (context.apiKey) {
    headers['X-API-Key'] = context.apiKey;
  }

  if (context.token) {
    headers.authorization = `Bearer ${context.token}`;
  }

  return headers;
}

/**
 * The options of the TypeScript client a command sends through: the endpoint,
 * the request headers and the CLI's user-agent product. An explicit
 * `--header` naming `X-User-Agent`, under any casing, replaces the client's
 * whole value; one naming `User-Agent` is sent as given, since the client never
 * sets that header itself. There is no flag to turn `X-User-Agent` off: the
 * client reads `AMESIO_TELEMETRY_DISABLED` from the environment itself, when
 * the command creates it.
 */
export function clientOptions(context: GlobalContext) {
  return {
    endpoint: context.endpoint as `https://${string}`,
    headers: requestHeaders(context),
    userAgentProducts: USER_AGENT_PRODUCTS,
  };
}
