import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const sb = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'data', 'storyboard.json'), 'utf-8'));
const fps = sb.fps || 30;
const bundleRel = 'out/.pm04-bundle';
fs.mkdirSync(path.join(ROOT, 'out', 'preview', 'scenes'), { recursive: true });

const NPX = process.platform === 'win32' ? 'npx.cmd' : 'npx';
const run = (cmd, args) => execFileSync(cmd, args, { stdio: 'inherit', shell: process.platform === 'win32' });

console.log('[recapture] Bundling Remotion project...');
run(NPX, ['remotion', 'bundle', 'src/index.ts', '--out-dir', bundleRel]);

const targetIds = new Set([
  'b002', 'b003', 'b012', 'b022', 'b023', 'b034', 'b035', 'b037', 'b038', 'b039',
  'b052', 'b054', 'b055', 'b057', 'b060', 'b061', 'b068', 'b069', 'b073', 'b080',
]);

for (const block of sb.blocks) {
  if (!targetIds.has(block.id)) continue;
  const midFrame = Math.max(0, Math.round(((block.startSec + block.endSec) / 2) * fps));
  const outRel = `out/preview/scenes/${block.id}.png`;
  console.log(`[recapture] ${block.id} @ frame ${midFrame}`);
  run(NPX, ['remotion', 'still', bundleRel, 'MainVideo', outRel, `--frame=${midFrame}`, '--quiet']);
}

console.log('[recapture] Capturing ThumbPm04A and ThumbPm04B...');
run(NPX, ['remotion', 'still', bundleRel, 'ThumbPm04A', 'out/thumb_pm04_A_llave.png', '--frame=0', '--quiet']);
run(NPX, ['remotion', 'still', bundleRel, 'ThumbPm04B', 'out/thumb_pm04_B_pasillo.png', '--frame=0', '--quiet']);

console.log('[recapture] Updating B-roll asset thumbnails & strict preview QA...');
run('node', ['scripts/generate-preview-qa.mjs', '--skip-renders', '--strict']);
console.log('[recapture] ALL DONE!');
