// Boost-X daily entry: hand POSTS.json (the quote-post URLs) to the grader.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
copyFileSync(join(here, 'POSTS.json'), join(out, 'POSTS.json'));

const posts = JSON.parse(readFileSync(join(here, 'POSTS.json'), 'utf8')).posts as string[];
console.log(`Boost-X entry: ${posts.length} quote posts handed to ${out}`);
for (const url of posts) console.log(`- ${url}`);
