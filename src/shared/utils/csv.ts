const CSV_MIME_TYPE = 'text/csv;charset=utf-8';

const BYTE_ORDER_MARK = '\uFEFF';

export const downloadTextFile = (content: string, fileName: string, type = CSV_MIME_TYPE): void => {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([content], { type }));
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(link.href);
};

export const downloadCsv = (rows: unknown[][], fileName: string): void =>
  downloadTextFile(
    BYTE_ORDER_MARK + rows.map(row => row.map(value => `"${String(value ?? '').replace(/"/g, '""')}"`).join(',')).join('\r\n'),
    fileName,
  );

// RFC 4180: quoted cells may hold commas, line breaks and doubled quotes.
export const parseCsvRows = (text: string): string[][] => {
  const source = text.replace(BYTE_ORDER_MARK, '');
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let quoted = false;

  const endCell = () => {
    row.push(cell.trim());
    cell = '';
  };

  const endRow = () => {
    endCell();
    if (row.some(Boolean)) rows.push(row);
    row = [];
  };

  for (let index = 0; index < source.length; index += 1) {
    const char = source[index];

    if (quoted && char === '"' && source[index + 1] === '"') {
      cell += '"';
      index += 1;
    } else if (char === '"') {
      quoted = !quoted;
    } else if (!quoted && char === ',') {
      endCell();
    } else if (!quoted && char === '\n') {
      endRow();
    } else if (!quoted && char === '\r') {
      if (source[index + 1] !== '\n') endRow();
    } else {
      cell += char;
    }
  }

  endRow();

  return rows;
};

export const parseCsvRecords = <Column extends string>(text: string, columns: Column[]): Record<Column, string>[] => {
  const rows = parseCsvRows(text);
  const header = rows[0]?.map(cell => cell.toLowerCase()) ?? [];
  const hasHeader = header.includes(columns[0]);
  const indexes = columns.map((column, position) => (hasHeader ? header.indexOf(column) : position));

  return rows
    .slice(hasHeader ? 1 : 0)
    .map(row => Object.fromEntries(columns.map((column, position) => [column, row[indexes[position]] ?? ''])) as Record<Column, string>);
};
