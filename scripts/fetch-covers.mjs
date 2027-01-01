// Downloads the cover of every rated album into public/covers, skipping any
// already there. Run `npm run covers` after adding an album.
// Needs Node 22.18+ (it imports a .ts file directly).
import { existsSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import { albumData } from '../app/data/albums.ts';

const DIR = new URL('../public/covers/', import.meta.url);
const AT_ONCE = 4;

await mkdir(DIR, { recursive: true });

const queue = albumData.filter((a) => a.rating !== -1 && !existsSync(new URL(`${a.mbid}.jpg`, DIR)));
console.log(`${queue.length} cover(s) to download`);

async function worker() {
  for (let album = queue.shift(); album; album = queue.shift()) {
    try {
      const res = await fetch(`https://coverartarchive.org/release-group/${album.mbid}/front-500.jpg`, {
        headers: { 'User-Agent': 'grant-website (https://github.com/rstr1/grant-website)' },
        signal: AbortSignal.timeout(30_000),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      await writeFile(new URL(`${album.mbid}.jpg`, DIR), Buffer.from(await res.arrayBuffer()));
      console.log(`saved   ${album.title}`);
    } catch (err) {
      console.error(`FAILED  ${album.title}: ${err.message}`);
      process.exitCode = 1;
    }
  }
}

await Promise.all(Array.from({ length: AT_ONCE }, worker));
