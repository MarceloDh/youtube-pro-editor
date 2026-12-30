import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const sb = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'data', 'storyboard.json'), 'utf-8'));
const fps = sb.fps || 30;
const bundleRel = 'out/.preview-bundle';
const NPX = process.platform === 'win32' ? 'npx.cmd' : 'npx';
const run = (cmd, args) => execFileSync(cmd, args, { stdio: 'inherit', shell: process.platform === 'win32' });

run(NPX, ['remotion', 'bundle', 'src/index.ts', '--out-dir', bundleRel]);
const targets = new Set(['b003', 'b007', 'b022', 'b023', 'b033', 'b036', 'b044', 'b063']);
for (const b of sb.blocks) {
  if (!targets.has(b.id)) continue;
  const f = Math.max(0, Math.round(((b.startSec + b.endSec) / 2) * fps));
  run(NPX, ['remotion', 'still', bundleRel, 'MainVideo', `out/preview/scenes/${b.id}.jpg`, `--frame=${f}`, '--image-format=jpeg', '--jpeg-quality=82', '--scale=0.45', '--quiet']);
}
run('node', ['scripts/generate-preview-qa.mjs', '--skip-renders', '--strict']);
run('python', ['scripts/make-pm05-all-sheets.py']);
