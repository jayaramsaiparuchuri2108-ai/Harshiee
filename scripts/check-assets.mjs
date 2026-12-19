// Verifies that every asset referenced in src/ exists in public/assets.
// Usage: npm run check:assets
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const OPTIONAL = new Set(['audio/birthday-wish.mp3']); // personal voice note, added by hand
const files = [];
const walk = (dir) => readdirSync(dir).forEach((name) => {
  const p = join(dir, name);
  statSync(p).isDirectory() ? walk(p) : /\.(jsx?|css)$/.test(name) && files.push(p);
});
walk('src');

const refs = new Set();
for (const file of files) {
  const text = readFileSync(file, 'utf8');
  for (const m of text.matchAll(/asset\(\s*['`]([^'`$]+)['`]\s*\)/g)) refs.add(m[1]);
  for (const m of text.matchAll(/['"`]\/assets\/([^'"`$]+)['"`]/g)) refs.add(decodeURIComponent(m[1]));
  for (const m of text.matchAll(/file:\s*'([^']+\.(?:jpe?g|png|webp))'/g)) refs.add(`photos/${m[1]}`);
  for (const m of text.matchAll(/photo\(\s*'([^']+)'\s*\)/g)) refs.add(`photos/originals/${m[1]}`);
}

let broken = 0;
for (const ref of [...refs].sort()) {
  const ok = existsSync(join('public/assets', ref));
  if (!ok && !OPTIONAL.has(ref)) broken += 1;
  console.log(`${ok ? '✓' : OPTIONAL.has(ref) ? '○ (optional, not added yet)' : '✗ MISSING'}  public/assets/${ref}`);
}
console.log(`\n${refs.size} references, ${broken} broken.`);
process.exit(broken ? 1 : 0);
