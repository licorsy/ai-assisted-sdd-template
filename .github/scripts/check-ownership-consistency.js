#!/usr/bin/env node

'use strict';

// The ownership boundary lives once, in .template-ownership.json. The README
// table "What's template material vs. what's yours to replace" explains it in
// prose; this check fails when the two disagree (issue #139, prompt 053):
//   - a path in the left column is not template-owned in the JSON;
//   - a path in the right column is template-owned in the JSON;
//   - a template-owned or shared path does not exist in the template;
//   - the `doc` the JSON points to does not exist.

const fs = require('fs');
const path = require('path');

const OWNERSHIP_FILE = '.template-ownership.json';
const README_FILE = 'README.md';
const TABLE_HEADING = "### What's template material vs. what's yours to replace";

function full(root, rel) {
  return root ? path.join(root, rel) : rel;
}

// The most specific listed path that covers `p` wins (a longer match beats a
// shorter one). Returns 'template_owned', 'project_owned', 'shared' or null.
function classify(ownership, p) {
  let best = null;
  let bestLen = -1;
  const consider = (entry, kind) => {
    const isDir = entry.endsWith('/');
    const covers = isDir ? p.startsWith(entry) : p === entry;
    if (covers && entry.length > bestLen) {
      best = kind;
      bestLen = entry.length;
    }
  };
  for (const e of ownership.template_owned || []) consider(e, 'template_owned');
  for (const e of ownership.project_owned || []) consider(e, 'project_owned');
  for (const e of Object.keys(ownership.shared || {})) consider(e, 'shared');
  return best;
}

function tableColumns(readme) {
  const lines = readme.split(/\r?\n/);
  const start = lines.findIndex((l) => l.trim() === TABLE_HEADING);
  if (start === -1) return null;
  const left = [];
  const right = [];
  for (let i = start + 1; i < lines.length; i += 1) {
    const line = lines[i];
    if (/^#{1,6}\s/.test(line)) break;
    if (!line.startsWith('|') || /^\|\s*-/.test(line)) continue;
    const cells = line.split('|').slice(1, -1).map((c) => c.trim());
    if (cells.length < 2 || cells[0].startsWith('Template-authoring')) continue;
    left.push(cells[0]);
    right.push(cells[1]);
  }
  return { left, right };
}

// Backticked tokens that look like repository paths and are complete: a token
// with "..." is a pattern, and a bare name is only a path when it names a root
// file exactly (README.md, CHANGELOG.md).
function pathsIn(cells, ownership) {
  const roots = new Set([
    ...(ownership.template_owned || []),
    ...(ownership.project_owned || []),
    ...Object.keys(ownership.shared || {}),
  ]);
  const out = [];
  for (const cell of cells) {
    for (const m of cell.matchAll(/`([^`]+)`/g)) {
      const token = m[1];
      if (token.includes('...') || token.includes(' ') || token.startsWith('/')) continue;
      if (!token.includes('/') && !roots.has(token)) continue;
      out.push(token);
    }
  }
  return out;
}

function checkOwnershipConsistency(root) {
  const errors = [];
  const ownershipPath = full(root, OWNERSHIP_FILE);
  if (!fs.existsSync(ownershipPath)) return [`missing file: ${OWNERSHIP_FILE}`];

  let ownership;
  try {
    ownership = JSON.parse(fs.readFileSync(ownershipPath, 'utf8'));
  } catch (e) {
    return [`${OWNERSHIP_FILE}: not valid JSON (${e.message})`];
  }

  if (ownership.doc && !fs.existsSync(full(root, ownership.doc))) {
    errors.push(`${OWNERSHIP_FILE}: "doc" points to ${ownership.doc}, which does not exist`);
  }

  for (const p of ownership.template_owned || []) {
    if (!fs.existsSync(full(root, p.replace(/\/$/, '')))) {
      errors.push(`${OWNERSHIP_FILE}: template_owned path ${p} does not exist in the template`);
    }
  }
  for (const p of Object.keys(ownership.shared || {})) {
    if (!fs.existsSync(full(root, p.replace(/\/$/, '')))) {
      errors.push(`${OWNERSHIP_FILE}: shared path ${p} does not exist in the template`);
    }
  }

  const readmePath = full(root, README_FILE);
  if (!fs.existsSync(readmePath)) return [...errors, `missing file: ${README_FILE}`];
  const columns = tableColumns(fs.readFileSync(readmePath, 'utf8'));
  if (!columns) return [...errors, `${README_FILE}: heading "${TABLE_HEADING}" not found`];

  for (const p of pathsIn(columns.left, ownership)) {
    const kind = classify(ownership, p);
    if (kind !== 'template_owned') {
      errors.push(`${README_FILE}: ${p} is in the template column but is ${kind || 'not listed'} in ${OWNERSHIP_FILE}`);
    }
  }
  for (const p of pathsIn(columns.right, ownership)) {
    const kind = classify(ownership, p);
    // A project column path the JSON does not list is fine: it is something
    // the project creates. It must not be template-owned.
    if (kind === 'template_owned') {
      errors.push(`${README_FILE}: ${p} is in the project column but is template_owned in ${OWNERSHIP_FILE}`);
    }
  }

  return errors;
}

function main() {
  const errors = checkOwnershipConsistency();
  if (errors.length > 0) {
    console.error('');
    for (const error of errors) console.error('  - ' + error);
    console.error('\n' + errors.length + ' ownership mismatch(es) found.');
    process.exitCode = 1;
    return;
  }
  console.log('README boundary table matches .template-ownership.json.');
}

if (require.main === module) {
  main();
}

module.exports = { classify, tableColumns, pathsIn, checkOwnershipConsistency };
