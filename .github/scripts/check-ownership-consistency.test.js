'use strict';

const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');

const { classify, checkOwnershipConsistency } = require('./check-ownership-consistency.js');

const OWNERSHIP = {
  version: 1,
  doc: 'docs/sync.md',
  template_owned: ['agents/', 'docs/manuals/', 'docs/prompts/basic-prompt-template.md'],
  project_owned: ['CHANGELOG.md', 'docs/prompts/', 'docs/manuals/examples/'],
  shared: { 'README.md': 'x' },
};

function makeRepo({ ownership = OWNERSHIP, left = '`agents/`', right = '`CHANGELOG.md`', files } = {}) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'ownership-fixture-'));
  const present = files || ['agents/a.md', 'docs/manuals/m.md', 'docs/prompts/basic-prompt-template.md', 'README.md', 'docs/sync.md'];
  for (const f of present) {
    fs.mkdirSync(path.dirname(path.join(root, f)), { recursive: true });
    fs.writeFileSync(path.join(root, f), 'x');
  }
  fs.writeFileSync(path.join(root, '.template-ownership.json'), JSON.stringify(ownership));
  fs.writeFileSync(
    path.join(root, 'README.md'),
    ["### What's template material vs. what's yours to replace", '', '| Template-authoring material (keep as-is) | Project artifacts |', '| --- | --- |', `| ${left} | ${right} |`, '', '### Next', ''].join('\n')
  );
  return root;
}

test('most specific path wins', () => {
  assert.strictEqual(classify(OWNERSHIP, 'docs/manuals/examples/risks.md'), 'project_owned');
  assert.strictEqual(classify(OWNERSHIP, 'docs/manuals/guide.md'), 'template_owned');
  assert.strictEqual(classify(OWNERSHIP, 'docs/prompts/basic-prompt-template.md'), 'template_owned');
  assert.strictEqual(classify(OWNERSHIP, 'nowhere/x.md'), null);
});

test('a README table that agrees with the JSON passes', () => {
  assert.deepStrictEqual(checkOwnershipConsistency(makeRepo()), []);
});

test('a template-column path that is project-owned in the JSON fails', () => {
  const errors = checkOwnershipConsistency(makeRepo({ left: '`docs/manuals/examples/risks.md`' }));
  assert.ok(errors.some((e) => e.includes('docs/manuals/examples/risks.md') && e.includes('project_owned')));
});

test('a template-column path the JSON does not list fails', () => {
  const errors = checkOwnershipConsistency(makeRepo({ left: '`scripts/x.md`' }));
  assert.ok(errors.some((e) => e.includes('scripts/x.md') && e.includes('not listed')));
});

test('a project-column path that is template-owned in the JSON fails', () => {
  const errors = checkOwnershipConsistency(makeRepo({ right: '`agents/a.md`' }));
  assert.ok(errors.some((e) => e.includes('agents/a.md') && e.includes('template_owned')));
});

test('patterns, commands and unlisted project paths are ignored', () => {
  const errors = checkOwnershipConsistency(makeRepo({ right: '`docs/adr/0002-...`, `/template-init`, `docs/`, `docs/prd.md`' }));
  assert.deepStrictEqual(errors, []);
});

test('a template-owned path missing from the template fails', () => {
  const errors = checkOwnershipConsistency(makeRepo({ files: ['agents/a.md', 'README.md', 'docs/sync.md'] }));
  assert.ok(errors.some((e) => e.includes('docs/manuals/') && e.includes('does not exist')));
});

test('a missing doc target fails', () => {
  const errors = checkOwnershipConsistency(makeRepo({ files: ['agents/a.md', 'docs/manuals/m.md', 'docs/prompts/basic-prompt-template.md', 'README.md'] }));
  assert.ok(errors.some((e) => e.includes('"doc"')));
});
