/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Module dependencies
 */

import Table from 'cli-table3';

/*
 * Module
 */

function formatCell(value: unknown): string {
  if (value === null || value === undefined) {
    return '';
  }

  if (typeof value === 'object') {
    return JSON.stringify(value);
  }

  return String(value);
}

/**
 * Renders an array of records as an ASCII table whose columns are the union of
 * the rows' keys. Used by `--pretty` for list responses.
 */
export function renderTable(rows: Record<string, unknown>[]): string {
  if (rows.length === 0) {
    return '(empty)';
  }

  const columns = [...rows.reduce((set, row) => {
    Object.keys(row).forEach((key) => set.add(key));

    return set;
  }, new Set<string>())];

  const table = new Table({ head: columns });

  for (const row of rows) {
    table.push(columns.map((column) => formatCell(row[column])));
  }

  return table.toString();
}
