// Entry program for make.fun "Nine seconds before the deadline"
// (post-x-nine-seconds-before-the-20261129-0600, Node 22, stdlib only).
// The entry is the X post itself: POST.json names the post, the house reads
// the post's views and interactions from X. This program only copies
// POST.json from the repository root to /output/POST.json, where the gate
// reads it. Nothing written here about the post is scored.
//
// Local check:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
  // Read-back for the local check: name the post id, or say the placeholder is still empty.
  const post = JSON.parse(readFileSync(join(OUTPUT_DIR, 'POST.json'), 'utf8')) as { url?: string };
  const m = post.url?.match(/status\/(\d+)/);
  if (m) console.log(`POST.json copied, post id ${m[1]}`);
  else console.log('POST.json copied, url is still the placeholder (post it on X first, then fill in the address)');
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
