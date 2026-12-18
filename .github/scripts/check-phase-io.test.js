'use strict';

const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');

const { parsePhases, checkPhaseIo, buildMatrix } = require('./check-phase-io.js');

function roadmap(phases) {
  return phases
    .map(
      ({ n, inputs, outputs }) =>
        `### Phase ${n} - Name\n\n#### Phase ${n} - Inputs\n\n${inputs.map((i) => `- ${i}`).join('\n')}\n\n` +
        `#### Phase ${n} - Generated artifacts\n\n${outputs.map((o) => `- ${o}`).join('\n')}\n\n#### Phase ${n} - Expected result\n\nx\n`
    )
    .join('\n');
}

test('inputs produced by an earlier phase pass', () => {
  const text = roadmap([
    { n: 0, inputs: ['The vision'], outputs: ['`/docs/status.md` - required'] },
    { n: 1, inputs: ['The startup choices in `/docs/status.md`'], outputs: ['`/docs/prd.md` - required'] },
    { n: 2, inputs: ['`docs/prd.md`'], outputs: ['`docs/delivery-plan.md` - required'] },
  ]);
  assert.deepStrictEqual(checkPhaseIo(text), []);
});

test('an orphan input, produced by no phase, fails and names the phase', () => {
  const text = roadmap([
    { n: 0, inputs: ['The vision'], outputs: ['`docs/status.md` - required'] },
    { n: 1, inputs: ['`docs/prd.md`'], outputs: ['`docs/prd.md` - required'] },
  ]);
  const errors = checkPhaseIo(text);
  assert.strictEqual(errors.length, 1);
  assert.ok(errors[0].includes('Phase 1') && errors[0].includes('docs/prd.md') && errors[0].includes('orphan'));
});

test('an input produced only by a LATER phase is not produced earlier and fails', () => {
  const text = roadmap([
    { n: 0, inputs: ['The vision'], outputs: ['`docs/status.md` - required'] },
    { n: 1, inputs: ['`docs/status.md`', '`docs/delivery-plan.md`'], outputs: ['`docs/prd.md` - required'] },
    { n: 2, inputs: ['`docs/prd.md`'], outputs: ['`docs/delivery-plan.md` - required'] },
  ]);
  const errors = checkPhaseIo(text);
  assert.strictEqual(errors.length, 1);
  assert.ok(errors[0].includes('delivery-plan.md'));
});

test('a phase from 1 on with no path-like input is reported as missing artifacts', () => {
  const text = roadmap([
    { n: 0, inputs: ['The vision'], outputs: ['`docs/status.md` - required'] },
    { n: 1, inputs: ['Known constraints'], outputs: ['`docs/prd.md` - required'] },
  ]);
  const errors = checkPhaseIo(text);
  assert.ok(errors.some((e) => e.includes('Phase 1') && e.includes('missing')));
});

test('an external input in the allowlist passes, and nothing else does', () => {
  const text = roadmap([
    { n: 0, inputs: ['The vision'], outputs: ['`docs/status.md` - required'] },
    { n: 1, inputs: ['`docs/status.md`', '`docs/references/infra-templates/`'], outputs: ['`docs/prd.md` - required'] },
    { n: 2, inputs: ['`docs/prd.md`', '`docs/references/other-templates/`'], outputs: ['`docs/x.md` - required'] },
  ]);
  const errors = checkPhaseIo(text);
  assert.strictEqual(errors.length, 1);
  assert.ok(errors[0].includes('other-templates'));
});

test('feature paths, bare file names, directories and globs match their outputs', () => {
  const text = roadmap([
    { n: 0, inputs: ['The vision'], outputs: ['`docs/status.md` - required', '`/docs/adr/*.md` - required'] },
    { n: 1, inputs: ['`docs/status.md`'], outputs: ['`specs/[NNN-feature-name]/plan.md` - required'] },
    { n: 2, inputs: ['`plan.md`', '`specs/[NNN-feature-name]/plan.md`', '`docs/adr/`', '`docs/adr/0001-x.md`'], outputs: ['`docs/z.md` - required'] },
  ]);
  assert.deepStrictEqual(checkPhaseIo(text), []);
});

test('commands and inline code that are not paths are ignored', () => {
  const text = roadmap([
    { n: 0, inputs: ['The vision'], outputs: ['`docs/status.md` - required'] },
    { n: 1, inputs: ['`docs/status.md`, then `/speckit-plan` and `[P]`'], outputs: ['`## Clarifications` section of `specs/[NNN-feature-name]/spec.md` - conditional'] },
  ]);
  assert.deepStrictEqual(checkPhaseIo(text), []);
  assert.deepStrictEqual(parsePhases(text).get(1).outputs, ['specs/NNN/spec.md']);
});

test('only the subject of an output bullet counts, not paths in its explanation', () => {
  const text = roadmap([
    { n: 0, inputs: ['The vision'], outputs: ['`docs/status.md` - required (kept by `agents/init.md`)'] },
    { n: 1, inputs: ['`agents/init.md`'], outputs: ['`docs/prd.md` - required'] },
  ]);
  assert.strictEqual(checkPhaseIo(text).length, 1);
});

test('Phase 8 may consume what a previous cycle produced, an earlier phase may not consume its own output', () => {
  const text = roadmap([
    { n: 0, inputs: ['The vision'], outputs: ['`docs/status.md` - required'] },
    { n: 1, inputs: ['`docs/status.md`', '`docs/prd.md`'], outputs: ['`docs/prd.md` - required'] },
    { n: 8, inputs: ['`docs/status.md`', '`docs/references/retrospective.md`'], outputs: ['`docs/references/retrospective.md` - required'] },
  ]);
  const errors = checkPhaseIo(text);
  assert.strictEqual(errors.length, 1);
  assert.ok(errors[0].includes('Phase 1'));
});

test('the matrix marks producers and consumers per phase', () => {
  const text = roadmap([
    { n: 0, inputs: ['The vision'], outputs: ['`docs/status.md` - required'] },
    { n: 1, inputs: ['`docs/status.md`'], outputs: ['`docs/status.md` - required'] },
  ]);
  const cell = buildMatrix(text).get('docs/status.md');
  assert.strictEqual(cell[0], 'P');
  assert.strictEqual(cell[1], 'PC');
});

test('a roadmap with no phase sections is reported, not passed', () => {
  assert.ok(checkPhaseIo('# nothing here').length > 0);
});

test('the real roadmap passes', () => {
  assert.deepStrictEqual(checkPhaseIo(fs.readFileSync('docs/strategy/roadmap.md', 'utf8')), []);
});
