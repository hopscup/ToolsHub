const cellText = cell => Array.isArray(cell) ? cell.map(part => part.text).join('').trim() : String(cell ?? '').trim();

// Explicit roles keep table navigation intact when the mobile layout uses grid.
export function guideTableAttributes(english, columns) {
  if (!english || columns.length < 3) return { table: {}, row: {}, heading: {}, cell: () => ({}) };

  const labels = columns.map(cellText);
  return {
    table: { role: 'table', 'data-guide-stack': '' },
    row: { role: 'row' },
    heading: { role: 'columnheader' },
    /** @param {string | {text: string}[]} [value] */
    cell(index, value) {
      if (index !== 0) return { role: 'cell', 'data-label': labels[index] };
      return labels[0] && /^\d+$/.test(cellText(value))
        ? { role: 'rowheader', 'data-label': labels[0] }
        : { role: 'rowheader' };
    },
  };
}
