// Run from the repository root: node --test tests/catalogue.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const tools = JSON.parse(read('tools.json'));
const filters = [...read('index.html').matchAll(/<button\b[^>]*\bdata-category=["']([^"']+)["']/gi)]
  .map(match => match[1]);

function validate(rows) {
  assert.ok(Array.isArray(rows) && rows.length, 'Expected a non-empty catalogue');
  assert.ok(filters.includes('all'), 'Missing ALL button');
  const names = new Set();
  for (const [index, row] of rows.entries()) {
    for (const key of ['name', 'category', 'description', 'more']) {
      assert.ok(typeof row?.[key] === 'string' && row[key].trim(), 'Missing ' + key + ' at row ' + (index + 1));
    }
    const name = row.name.trim().toLowerCase();
    assert.ok(!names.has(name), 'Duplicate name: ' + name);
    names.add(name);
    assert.ok(row.category !== 'all' && filters.includes(row.category), 'Unknown category: ' + row.category);
  }
  for (const filter of filters) {
    if (filter !== 'all') assert.ok(rows.some(row => row.category === filter), 'Empty filter: ' + filter);
  }
}

test('published catalogue matches filter buttons', () => validate(tools));
const replaceFirst = patch => [{ ...tools[0], ...patch }, ...tools.slice(1)];
test('rejects blank or missing content', () => {
  assert.throws(() => validate(replaceFirst({ more: ' ' })), /Missing more/);
  assert.throws(() => validate(replaceFirst({ description: undefined })), /Missing description/);
});
test('rejects normalized duplicates', () => {
  const duplicate = { ...tools[0], name: ' ' + tools[0].name.toUpperCase() + ' ' };
  assert.throws(() => validate([...tools, duplicate]), /Duplicate name/);
});
test('rejects unknown categories', () => {
  assert.throws(() => validate(replaceFirst({ category: 'all' })), /Unknown category/);
});
