#!/usr/bin/env node

'use strict';

// Checks the roadmap's phase inputs and outputs. It reads each phase's
// "Inputs" and "Generated artifacts" lists, builds the matrix artifact x phase
// (produces, consumes) and fails when an Input names a path-like artifact that
// no earlier phase lists as an output.
//
// Rules:
//  1. Every phase from 1 on names at least one path-like Input (Phase 0 starts
//     from the human's vision, so it has none).
//  2. Every path-like Input is produced by an earlier phase, or is in
//     EXTERNAL_INPUTS (assets the template provides, not produced by a phase).
//  3. Phase 8 closes the loop: it may consume what a previous cycle's Phase 8
//     produced (its retrospective), so its own outputs count for its inputs.
//
// A path-like token is a backticked token without spaces that holds a "/" or
// ends in .md, .json, .jsonl or .js. Outputs come from the subject of each
// Generated-artifacts bullet (the text before " - "), inputs from the whole
// bullet. Plain Node, no dependencies.

const fs = require('fs');

const ROADMAP_PATH = 'docs/strategy/roadmap.md';
const LOOP_PHASE = 8;

// Inputs that no phase produces: the template ships them.
const EXTERNAL_INPUTS = ['docs/references/infra-templates/'];

function normalize(token) {
  return token.replace(/^\/+/, '').replace(/\[NNN-feature-name\]/g, 'NNN');
}

function isPathLike(token) {
  if (/\s/.test(token)) return false;
  const t = normalize(token);
  if (t.startsWith('speckit-')) return false;
  return t.includes('/') || /\.(md|json|jsonl|js)$/.test(t);
}

function pathTokens(text) {
  const tokens = [];
  const re = /`([^`]+)`/g;
  let m;
  while ((m = re.exec(text)) !== null) {
    if (isPathLike(m[1])) tokens.push(normalize(m[1]));
  }
  return tokens;
}

function parsePhases(text) {
  const phases = new Map();
  let phase = null;
  let mode = null;
  for (const line of text.split(/\r?\n/)) {
    const heading = /^#### Phase (\d+) - (Inputs|Generated artifacts)\s*$/.exec(line);
    if (heading) {
      phase = Number(heading[1]);
      mode = heading[2] === 'Inputs' ? 'inputs' : 'outputs';
      if (!phases.has(phase)) phases.set(phase, { inputs: [], outputs: [] });
      continue;
    }
    if (/^#{1,4} /.test(line)) {
      mode = null;
      continue;
    }
    if (!mode || !line.startsWith('- ')) continue;
    const bullet = line.slice(2);
    if (mode === 'inputs') {
      phases.get(phase).inputs.push(...pathTokens(bullet));
    } else {
      const subject = bullet.split(/\s-\s/)[0];
      phases.get(phase).outputs.push(...pathTokens(subject));
    }
  }
  return phases;
}

function globToRegExp(glob) {
  const escaped = glob.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '[^/]*');
  return new RegExp(`^${escaped}$`);
}

function matches(input, output) {
  if (input === output) return true;
  if (input.endsWith('/') && output.startsWith(input)) return true;
  if (!input.includes('/') && output.endsWith(`/${input}`)) return true;
  if (output.includes('*') && globToRegExp(output).test(input)) return true;
  return false;
}

function checkPhaseIo(text, { externalInputs = EXTERNAL_INPUTS } = {}) {
  const phases = parsePhases(text);
  const errors = [];
  if (phases.size === 0) return ['no phase Inputs or Generated artifacts found in the roadmap'];

  for (const [n, { inputs }] of [...phases].sort((a, b) => a[0] - b[0])) {
    if (n >= 1 && inputs.length === 0) {
      errors.push(`Phase ${n}: Inputs name no artifact path (missing)`);
    }
    for (const input of inputs) {
      if (externalInputs.some((e) => matches(input, e))) continue;
      const produced = [...phases].some(([p, { outputs }]) =>
        (p < n || (p === n && n === LOOP_PHASE)) && outputs.some((o) => matches(input, o))
      );
      if (!produced) {
        errors.push(`Phase ${n}: Input \`${input}\` is not produced by any earlier phase (orphan input)`);
      }
    }
  }
  return errors;
}

function buildMatrix(text) {
  const phases = parsePhases(text);
  const rows = new Map();
  const mark = (artifact, phase, kind) => {
    if (!rows.has(artifact)) rows.set(artifact, {});
    const cell = rows.get(artifact);
    if (!(cell[phase] || '').includes(kind)) cell[phase] = (cell[phase] || '') + kind;
  };
  for (const [n, { inputs, outputs }] of phases) {
    for (const o of outputs) mark(o, n, 'P');
    for (const i of inputs) mark(i, n, 'C');
  }
  return rows;
}

function formatMatrix(text) {
  const phases = [...parsePhases(text).keys()].sort((a, b) => a - b);
  const rows = buildMatrix(text);
  const lines = [`artifact | ${phases.map((p) => `P${p}`).join(' ')}  (P produces, C consumes)`];
  for (const [artifact, cell] of [...rows].sort((a, b) => a[0].localeCompare(b[0]))) {
    lines.push(`${artifact} | ${phases.map((p) => (cell[p] || '-').padEnd(2)).join(' ')}`);
  }
  return lines.join('\n');
}

function main() {
  const args = process.argv.slice(2);
  const file = args.find((a) => !a.startsWith('--')) || ROADMAP_PATH;
  const text = fs.readFileSync(file, 'utf8');
  if (args.includes('--matrix')) {
    console.log(formatMatrix(text));
    return;
  }
  const errors = checkPhaseIo(text);
  if (errors.length > 0) {
    console.error('');
    for (const error of errors) console.error('  - ' + error);
    console.error('\n' + errors.length + ' phase input/output problem(s) found.');
    process.exitCode = 1;
    return;
  }
  console.log('Every phase Input is produced by an earlier phase.');
}

if (require.main === module) main();

module.exports = { parsePhases, checkPhaseIo, buildMatrix, formatMatrix, EXTERNAL_INPUTS };
