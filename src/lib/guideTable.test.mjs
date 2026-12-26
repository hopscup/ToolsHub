import assert from 'node:assert/strict';
import test from 'node:test';
import { guideTableAttributes } from './guideTable.js';

test('Russian and two-column comparisons retain native table markup', () => {
  for (const attrs of [guideTableAttributes(false, ['A', 'B', 'C']), guideTableAttributes(true, ['A', 'B'])]) {
    assert.deepEqual([attrs.table, attrs.row, attrs.heading, attrs.cell(0, '10'), attrs.cell(1)], [{}, {}, {}, {}, {}]);
  }
});

test('wide English tables preserve column and row headers in the stacked layout', () => {
  const attrs = guideTableAttributes(true, [[{ text: 'Profiles' }], [{ text: 'Plan' }, { text: ' price' }], [{ text: 'Features' }]]);
  assert.equal(attrs.table.role, 'table');
  assert.equal(attrs.row.role, 'row');
  assert.equal(attrs.heading.role, 'columnheader');
  assert.deepEqual(attrs.cell(0, [{ text: '10' }]), { role: 'rowheader', 'data-label': 'Profiles' });
  assert.deepEqual(attrs.cell(0, [{ text: 'Free' }]), { role: 'rowheader' });
  assert.deepEqual(attrs.cell(1), { role: 'cell', 'data-label': 'Plan price' });
  assert.deepEqual(guideTableAttributes(true, ['', 'Plan', 'Fee']).cell(0, '10'), { role: 'rowheader' });
});
