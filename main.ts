// news-image-20261203 entry: copies the front-page image beside this file
// to /output/entry.png. Offline, no other reads, deterministic.
import { copyFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
copyFileSync(new URL('./entry.png', import.meta.url), join(outDir, 'entry.png'));
