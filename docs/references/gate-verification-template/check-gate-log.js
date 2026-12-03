#!/usr/bin/env node

'use strict';

// Reference implementation for a project generated from this template.
// This template repository does not run this script on itself - see
// docs/references/gate-verification-template/README.md for scope and
// adoption. It validates the `## Gate log` section of docs/status.md
// against the grammar owned by agents/orchestrator.md, Step 2, and it
// validates positively: every non-blank line in the section must match,
// so an off-grammar line fails loudly instead of being skipped.

const fs = require('fs');
const path = require('path');

const ENTERED_RE = /^- (\d{4}-\d{2}-\d{2}) \| Phase (\d+) \| ENTERED$/;
const CLOSED_RE =
  /^- (\d{4}-\d{2}-\d{2}) \| Phase (\d+) \| CLOSED \| met (\d+) \| n\/a (\d+) \| not met (\d+) \| not measured (\d+) \| human-min (\d+|-)$/;
const SECTION_RE = /^## Gate log\s*$/;
const NEXT_SECTION_RE = /^## /;

function extractSection(content) {
  const lines = content.split(/\r?\n/);
  const start = lines.findIndex((line) => SECTION_RE.test(line));
  if (start === -1) return null;
  const body = [];
  for (let i = start + 1; i < lines.length; i += 1) {
    if (NEXT_SECTION_RE.test(lines[i])) break;
    body.push({ number: i + 1, text: lines[i].trim() });
  }
  return body.filter((line) => line.text !== '');
}

function validDate(iso) {
  const date = new Date(`${iso}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === iso;
}

function checkGateLog(content) {
  const lines = extractSection(content);
  if (lines === null) return { errors: ['no "## Gate log" section in docs/status.md'], entries: [] };

  const errors = [];
  const entries = [];
  const open = new Set();
  let lastDate = null;

  for (const { number, text } of lines) {
    const entered = text.match(ENTERED_RE);
    const closed = text.match(CLOSED_RE);
    if (!entered && !closed) {
      errors.push(`line ${number}: does not match the gate log grammar: ${text}`);
      continue;
    }
    const [, date, phaseText] = entered || closed;
    const phase = Number(phaseText);
    if (!validDate(date)) {
      errors.push(`line ${number}: not a real date: ${date}`);
      continue;
    }
    if (lastDate && date < lastDate) {
      errors.push(`line ${number}: date ${date} goes back before ${lastDate}`);
    }
    lastDate = date;

    if (entered) {
      if (open.has(phase)) errors.push(`line ${number}: Phase ${phase} entered twice without a CLOSED line`);
      open.add(phase);
      entries.push({ date, phase, event: 'ENTERED' });
    } else {
      if (!open.has(phase)) errors.push(`line ${number}: Phase ${phase} CLOSED without an earlier ENTERED line`);
      open.delete(phase);
      const [, , , met, na, notMet, notMeasured, humanMin] = closed;
      entries.push({
        date,
        phase,
        event: 'CLOSED',
        met: Number(met),
        notApplicable: Number(na),
        notMet: Number(notMet),
        notMeasured: Number(notMeasured),
        humanMinutes: humanMin === '-' ? null : Number(humanMin),
      });
    }
  }

  return { errors, entries };
}

function main() {
  const statusPath = path.join(process.cwd(), 'docs', 'status.md');
  if (!fs.existsSync(statusPath)) {
    console.error('GATE LOG FAIL: docs/status.md not found (run from the project root)');
    process.exit(1);
  }
  const { errors, entries } = checkGateLog(fs.readFileSync(statusPath, 'utf8'));
  if (errors.length > 0) {
    console.error(`GATE LOG FAIL: ${errors.length} problem(s)`);
    for (const error of errors) console.error(`  - ${error}`);
    process.exit(1);
  }
  console.log(`GATE LOG PASS: ${entries.length} line(s)`);
}

if (require.main === module) main();

module.exports = { checkGateLog };
