'use strict';

const test = require('node:test');
const assert = require('node:assert');
const { checkGateLog } = require('./check-gate-log');

const status = (lines) => `# Status\n\n## Gate log\n\n${lines.join('\n')}\n\n## Next\n\n- not part of the log\n`;

test('a well-formed log passes and parses its counts', () => {
  const { errors, entries } = checkGateLog(
    status([
      '- 2026-12-01 | Phase 1 | ENTERED',
      '- 2026-12-05 | Phase 1 | CLOSED | met 5 | n/a 1 | not met 0 | not measured 0 | human-min 90',
      '- 2026-12-05 | Phase 2 | ENTERED',
    ]),
  );
  assert.deepStrictEqual(errors, []);
  assert.strictEqual(entries.length, 3);
  assert.strictEqual(entries[1].humanMinutes, 90);
  assert.strictEqual(entries[1].notApplicable, 1);
});

test('an empty section passes', () => {
  assert.deepStrictEqual(checkGateLog(status([])).errors, []);
});

test('a missing section fails', () => {
  assert.strictEqual(checkGateLog('# Status\n').errors.length, 1);
});

test('an off-grammar line fails instead of being skipped', () => {
  const { errors } = checkGateLog(status(['- 2026-12-01 | phase 1 | Entered']));
  assert.strictEqual(errors.length, 1);
  assert.match(errors[0], /grammar/);
});

test('CLOSED without ENTERED fails', () => {
  const { errors } = checkGateLog(
    status(['- 2026-12-05 | Phase 3 | CLOSED | met 1 | n/a 0 | not met 0 | not measured 0 | human-min -']),
  );
  assert.match(errors[0], /without an earlier ENTERED/);
});

test('a date going backwards fails', () => {
  const { errors } = checkGateLog(
    status(['- 2026-12-05 | Phase 1 | ENTERED', '- 2026-12-01 | Phase 1 | CLOSED | met 1 | n/a 0 | not met 0 | not measured 0 | human-min -']),
  );
  assert.match(errors[0], /goes back/);
});

test('an impossible date fails', () => {
  const { errors } = checkGateLog(status(['- 2026-02-30 | Phase 1 | ENTERED']));
  assert.match(errors[0], /not a real date/);
});

test('a human estimate of "-" is recorded as absent, not zero', () => {
  const { entries } = checkGateLog(
    status(['- 2026-12-01 | Phase 1 | ENTERED', '- 2026-12-02 | Phase 1 | CLOSED | met 2 | n/a 0 | not met 0 | not measured 1 | human-min -']),
  );
  assert.strictEqual(entries[1].humanMinutes, null);
});
