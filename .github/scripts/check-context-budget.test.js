'use strict';

const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');

const {
  countLines,
  checkContextBudget,
  WARN_LINES,
  MAX_LINES,
  MAX_BYTES,
} = require('./check-context-budget.js');

function makeFixtureRepo(files) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'context-budget-fixture-'));
  for (const [name, content] of Object.entries(files)) {
    fs.writeFileSync(path.join(root, name), content);
  }
  return root;
}

const lines = (n) => 'x\n'.repeat(n);

test('countLines ignores the final newline', () => {
  assert.strictEqual(countLines(''), 0);
  assert.strictEqual(countLines('a\nb\n'), 2);
  assert.strictEqual(countLines('a\nb'), 2);
});

test('files at the warning line pass without a warning', () => {
  const root = makeFixtureRepo({ 'AGENTS.md': lines(WARN_LINES) });
  assert.deepStrictEqual(checkContextBudget(root), { errors: [], warnings: [] });
});

test('above the warning line warns and does not fail', () => {
  const root = makeFixtureRepo({ 'CLAUDE.md': lines(MAX_LINES) });
  const { errors, warnings } = checkContextBudget(root);
  assert.deepStrictEqual(errors, []);
  assert.strictEqual(warnings.length, 1);
});

test('above the line ceiling fails', () => {
  const root = makeFixtureRepo({ 'AGENTS.md': lines(MAX_LINES + 1) });
  assert.strictEqual(checkContextBudget(root).errors.length, 1);
});

test('few but very long lines fail on bytes', () => {
  const root = makeFixtureRepo({ 'CLAUDE.md': 'x'.repeat(MAX_BYTES + 1) });
  assert.match(checkContextBudget(root).errors[0], /bytes/);
});

test('a repository without these files passes', () => {
  assert.deepStrictEqual(checkContextBudget(makeFixtureRepo({})), { errors: [], warnings: [] });
});
