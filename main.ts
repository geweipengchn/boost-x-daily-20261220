// Boost X Daily entry (Node 22, standard library only).
// POSTS.json at the repository root lists up to four public X posts, each a
// quote of, or direct reply to, a different @makefunai pool post at or after
// the floor post 2130763312912814529, each carrying make.fun or @makefunai
// plus this round's play code, and each answered post liked by the same
// account before submission. The house reads POSTS.json from the repository
// and the posts themselves on X; this program only validates the list shape
// and copies it to /output, deterministically, exiting 0. Nothing it writes
// is scored: score is 2 per repost and quote plus 1 per like of the posts,
// read by the house at the deadline.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const botDir = process.env.MAKEFUN_BOT_DIR ?? here;

interface PostsFile { posts: string[] }

const raw = readFileSync(join(botDir, 'POSTS.json'), 'utf8');
const parsed = JSON.parse(raw) as PostsFile;
if (!Array.isArray(parsed.posts) || parsed.posts.length < 1 || parsed.posts.length > 4) {
  console.error('POSTS.json must list 1 to 4 posts');
  process.exit(1);
}
const pattern = /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/([A-Za-z0-9_]+)\/status\/(\d+)$/;
const seen = new Set<string>();
for (const [index, url] of parsed.posts.entries()) {
  const match = pattern.exec(url.trim());
  if (!match) {
    console.error(`post ${index + 1} is not an X status address: ${url}`);
    process.exit(1);
  }
  const [, , , handle, id] = match;
  if (handle.toLowerCase() === 'makefunai') {
    console.error(`post ${index + 1} names make.fun's own post, not the entrant's`);
    process.exit(1);
  }
  if (seen.has(id)) {
    console.error(`post ${index + 1} repeats status ${id}`);
    process.exit(1);
  }
  seen.add(id);
  console.log(`Boost entry post ${index + 1}: @${handle} status ${id}`);
}

// Deterministic hand-in: same POSTS.json in, same bytes out, every run.
mkdirSync(out, { recursive: true });
copyFileSync(join(botDir, 'POSTS.json'), join(out, 'POSTS.json'));
console.log(`Boost entry: ${parsed.posts.length} quote/reply posts copied to ${out}`);
