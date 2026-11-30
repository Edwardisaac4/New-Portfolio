/**
 * Saves a poster for each project video: a WebP still that the page shows while
 * the video loads. Run with: npm run make:posters
 *
 * Reads the projects in src/constants/index.js, so the list lives in one place:
 * every video with a `poster` path gets that file written from a frame of the
 * video. Frames are taken 1s in (past any fade-in) unless FRAME_AT names a
 * better moment for that video. Existing posters are overwritten.
 */
import { execFileSync } from 'child_process';
import ffmpegPath from 'ffmpeg-static';
import fs from 'fs';
import path from 'path';
import { projects } from '../src/constants/index.js';

const DEFAULT_FRAME_AT = 1;

// Seconds into the video, for videos whose first second isn't representative,
// e.g. { '/project videos/Example-opt.mp4': 3.5 } for one that fades in from black
const FRAME_AT = {};

// Cards on the Work page are about 600px wide, so this stays sharp at 1.5x
const MAX_WIDTH = 960;

let made = 0;
for (const { title, media } of projects) {
  if (media.type !== 'video' || !media.poster) continue;

  const video = path.join('public', media.src);
  const poster = path.join('public', media.poster);
  const at = FRAME_AT[media.src] ?? DEFAULT_FRAME_AT;

  fs.mkdirSync(path.dirname(poster), { recursive: true });
  execFileSync(ffmpegPath, [
    '-y', '-loglevel', 'error',
    '-ss', String(at), '-i', video,
    '-frames:v', '1',
    '-vf', `scale='min(${MAX_WIDTH},iw)':-2`,
    '-c:v', 'libwebp', '-quality', '75',
    poster,
  ]);

  console.log(`✓ ${title}: ${poster} (${(fs.statSync(poster).size / 1024).toFixed(0)} KB, frame at ${at}s)`);
  made++;
}

console.log(made ? `\n${made} posters written.` : 'No video projects with a `poster` path found.');
