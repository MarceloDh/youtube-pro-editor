import { execFile, execFileSync } from 'node:child_process';
import path from 'node:path';
import { promisify } from 'node:util';
import { readJson, ROOT_DIR } from './lib/env.mjs';

const execFileAsync = promisify(execFile);
const NPX = process.platform === 'win32' ? 'npx.cmd' : 'npx';
const IS_WIN = process.platform === 'win32';
const bundleRel = 'out/.preview-bundle';

const sb = readJson('src/data/storyboard.json');
const fps = sb.fps || 30;

const TARGETS = new Set([
  'b022', 'b029', 'b050', 'b052', 'b053', 'b055', 'b056', 'b058', 'b060',
  'b062', 'b063', 'b081', 'b087', 'b089', 'b090', 'b091', 'b114',
]);

console.log('[pm07-polish] Re-bundling Remotion once...');
execFileSync(NPX, ['remotion', 'bundle', 'src/index.ts', `--out-dir=${bundleRel}`], {
  cwd: ROOT_DIR,
  stdio: 'pipe',
  shell: IS_WIN,
});

const jobs = (sb.blocks || [])
  .filter((b) => TARGETS.has(b.id))
  .map((b) => ({
    comp: 'MainVideo',
    frame: Math.round(((b.startSec + b.endSec) / 2) * fps),
    outRel: `out/preview/scenes/${b.id}.jpg`,
    extra: ['--image-format=jpeg', '--jpeg-quality=80', '--scale=0.45'],
  }));

// Also capture A/B thumbnails and 1 vertical Short preview frame with ShortSubtitles
jobs.push(
  { comp: 'ThumbPm07A', frame: 0, outRel: 'out/thumb_pm07_A_luz.png', extra: [] },
  { comp: 'ThumbPm07B', frame: 0, outRel: 'out/thumb_pm07_B_aplausos.png', extra: [] },
  { comp: 'LighthouseReel', frame: 240, outRel: 'out/pm07_short_preview.png', extra: ['--scale=0.5'] }
);

let idx = 0;
await Promise.all(
  Array.from({ length: 4 }, async () => {
    while (idx < jobs.length) {
      const j = jobs[idx++];
      await execFileAsync(
        NPX,
        ['remotion', 'still', bundleRel, j.comp, j.outRel, `--frame=${j.frame}`, ...j.extra],
        { cwd: ROOT_DIR, shell: IS_WIN, maxBuffer: 10 * 1024 * 1024 }
      );
      console.log(`[pm07-polish] Rendered ${j.outRel}`);
    }
  })
);
console.log('[pm07-polish] Done!');
