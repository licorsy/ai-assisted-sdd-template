#!/usr/bin/env node

// Context budget for the files an agent loads in every session (prompt 034-context-budget).
// 200 lines is the Claude Code documentation target for CLAUDE.md; the byte
// ceiling stops very long lines from passing a line count alone.

'use strict';

const fs = require('fs');
const path = require('path');

const FILES = ['AGENTS.md', 'CLAUDE.md'];
const WARN_LINES = 100;
const MAX_LINES = 200;
const MAX_BYTES = 25 * 1024;

function countLines(text) {
  if (text === '') return 0;
  const parts = text.split('\n');
  return text.endsWith('\n') ? parts.length - 1 : parts.length;
}

function checkContextBudget(root = '.') {
  const errors = [];
  const warnings = [];

  for (const file of FILES) {
    const full = path.join(root, file);
    if (!fs.existsSync(full)) continue;

    const content = fs.readFileSync(full);
    const lines = countLines(content.toString('utf8'));

    if (lines > MAX_LINES) {
      errors.push(`${file}: ${lines} lines, ceiling is ${MAX_LINES}`);
    } else if (lines > WARN_LINES) {
      warnings.push(`${file}: ${lines} lines, aim for ${WARN_LINES} or fewer`);
    }
    if (content.length > MAX_BYTES) {
      errors.push(`${file}: ${content.length} bytes, ceiling is ${MAX_BYTES}`);
    }
  }

  return { errors, warnings };
}

function main() {
  const { errors, warnings } = checkContextBudget();

  for (const warning of warnings) console.log(`::warning::${warning}`);

  if (errors.length > 0) {
    for (const error of errors) console.error('  - ' + error);
    console.error(
      '\nContext budget exceeded. Keep these files as a map: move procedures ' +
        'to skills or to documents loaded on demand.'
    );
    process.exitCode = 1;
    return;
  }

  console.log('Context files are within budget.');
}

if (require.main === module) {
  main();
}

module.exports = { countLines, checkContextBudget, WARN_LINES, MAX_LINES, MAX_BYTES };
