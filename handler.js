'use strict';
const fs = require('node:fs/promises');
const path = require('node:path');
const def = require('./tool.json');

async function execute(args, ctx) {
  const root = path.resolve(ctx && ctx.workspacePath ? ctx.workspacePath : process.cwd());
  const limit = Number((args && args.maxLines) || 250);
  const offenders = [];
  async function walk(dir, depth) {
    if (depth > 5) return;
    const entries = await fs.readdir(dir, { withFileTypes: true }).catch(() => []);
    for (const e of entries) {
      if (['node_modules', '.git', 'dist', '.dist', 'release'].includes(e.name)) continue;
      const full = path.join(dir, e.name);
      if (e.isDirectory()) await walk(full, depth + 1);
      else if (/\.(ts|tsx|js|jsx)$/.test(e.name)) {
        const txt = await fs.readFile(full, 'utf8').catch(() => '');
        const lines = txt.split('\n').length;
        if (lines > limit) offenders.push({ file: path.relative(root, full), lines });
      }
    }
  }
  await walk(root, 0);
  offenders.sort((a, b) => b.lines - a.lines);
  return { maxLines: limit, count: offenders.length, files: offenders.slice(0, 25) };
}

function getDefinition() { return def; }
module.exports = { execute, getDefinition };
