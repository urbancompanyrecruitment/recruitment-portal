import { parseCsvRecords, parseCsvRows } from './csv';

describe('csv parsing', () => {
  it('keeps commas, quotes and line breaks inside quoted cells and skips blank lines', () => {
    const text = '﻿name,hub\r\n"Reyes, Ana","Tampines, ""East"""\r\n\r\nLin,"Line\nbreak"\nTan,Bedok';

    expect(parseCsvRows(text)).toEqual([
      ['name', 'hub'],
      ['Reyes, Ana', 'Tampines, "East"'],
      ['Lin', 'Line\nbreak'],
      ['Tan', 'Bedok'],
    ]);
  });

  it('maps columns by header in any order and fills missing cells with empty strings', () => {
    expect(parseCsvRecords('hub_name,candidate_id\r\n"Jurong, West",abc\r\nBedok', ['candidate_id', 'hub_name'])).toEqual([
      { candidate_id: 'abc', hub_name: 'Jurong, West' },
      { candidate_id: '', hub_name: 'Bedok' },
    ]);
  });
});
