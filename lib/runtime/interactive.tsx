/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Module dependencies
 */

import { useState } from 'react';
import { Box, Text, render, useApp } from 'ink';
import SelectInput from 'ink-select-input';
import TextInput from 'ink-text-input';

/*
 * Module types
 */

export type FieldSpec = {
  name: string;
  in: 'params' | 'query' | 'body';
  required: boolean;
  description?: string;
  type?: string;
  enum?: string[];
};

export type CommandSpec = {
  command: string;
  summary: string;
  hasBody: boolean;
  fields: FieldSpec[];
};

type Collected = {
  params: Record<string, unknown>;
  query: Record<string, unknown>;
  body: unknown;
};

/*
 * Module
 */

const BODY_FIELD: FieldSpec = { name: '__body__', in: 'body', required: true, type: 'object' };

/** Coerces a prompt string into the field's declared JSON type. */
function coerce(raw: string, type?: string): unknown {
  if (raw === '') {
    return undefined;
  }

  if (type === 'number' || type === 'integer') {
    return Number(raw);
  }

  if (type === 'boolean') {
    return /^(true|1|yes|y)$/i.test(raw);
  }

  if (type === 'array' || type === 'object') {
    try {
      return JSON.parse(raw);
    } catch {
      return raw;
    }
  }

  return raw;
}

function assemble(spec: CommandSpec, collected: Collected): Record<string, unknown> {
  const input: Record<string, unknown> = {};

  if (Object.keys(collected.params).length > 0) {
    input.params = collected.params;
  }

  if (Object.keys(collected.query).length > 0) {
    input.query = collected.query;
  }

  if (spec.hasBody) {
    input.body = collected.body ?? {};
  }

  return input;
}

type WizardProps = {
  spec: CommandSpec;
  onDone: (input: Record<string, unknown>) => void;
};

function Wizard({ spec, onDone }: WizardProps) {
  const { exit } = useApp();
  const steps = spec.hasBody ? [...spec.fields, BODY_FIELD] : spec.fields;
  const [index, setIndex] = useState(0);
  const [value, setValue] = useState('');
  const [collected] = useState<Collected>({ params: {}, query: {}, body: undefined });

  if (index >= steps.length) {
    return null;
  }

  const field = steps[index];

  const commit = (raw: string) => {
    if (field.name === '__body__') {
      try {
        collected.body = raw ? JSON.parse(raw) : {};
      } catch {
        collected.body = {};
      }
    } else {
      const coerced = coerce(raw, field.type);

      if (coerced !== undefined) {
        collected[field.in === 'query' ? 'query' : 'params'][field.name] = coerced;
      }
    }

    const next = index + 1;
    setValue('');

    if (next >= steps.length) {
      onDone(assemble(spec, collected));
      exit();

      return;
    }

    setIndex(next);
  };

  const isBody = field.name === '__body__';
  const label = isBody ? 'JSON body' : `${field.name}${field.required ? ' (required)' : ''}`;

  return (
    <Box flexDirection="column">
      <Text color="cyan">{spec.command}</Text>
      {field.description ? <Text dimColor>{field.description}</Text> : null}
      {!isBody && field.enum && field.enum.length > 0 ? (
        <SelectInput
          items={field.enum.map((option) => ({ label: option, value: option }))}
          onSelect={(item) => commit(String(item.value))}
        />
      ) : (
        <Box>
          <Text>{label}: </Text>
          <TextInput value={value} onChange={setValue} onSubmit={commit} />
        </Box>
      )}
    </Box>
  );
}

/**
 * Renders the prompt wizard for a command and resolves with the assembled SDK
 * input ({ params?, query?, body? }).
 */
export async function runInteractive(spec: CommandSpec): Promise<Record<string, unknown>> {
  return new Promise((resolve) => {
    const app = render(<Wizard spec={spec} onDone={resolve} />);

    void app.waitUntilExit();
  });
}
