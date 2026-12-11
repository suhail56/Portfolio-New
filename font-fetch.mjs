// Downloads latin woff2 subsets for self-hosting + emits @font-face CSS.
// Usage: node font-fetch.mjs
import { writeFileSync, mkdirSync } from 'node:fs';

mkdirSync('public/fonts', { recursive: true });

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36';

const cssUrl =
  'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Instrument+Serif:ital@1&family=JetBrains+Mono:wght@400;500;600&display=swap';

const css = await (await fetch(cssUrl, { headers: { 'User-Agent': UA } })).text();

// split into comment-labeled blocks:  /* latin */ @font-face { ... }
const chunks = css.split('/*').slice(1);
const faces = [];
for (const chunk of chunks) {
  const subset = chunk.split('*/')[0].trim();
  if (subset !== 'latin') continue;
  const fam = chunk.match(/font-family: '([^']+)'/)?.[1];
  const weight = chunk.match(/font-weight: (\d+)/)?.[1];
  const style = chunk.match(/font-style: (\w+)/)?.[1];
  const src = chunk.match(/url\((https:\/\/[^)]+\.woff2)\)/)?.[1];
  const range = chunk.match(/unicode-range: ([^;]+);/)?.[1];
  if (fam && src) faces.push({ fam, weight, style, src, range });
}

console.log(`found ${faces.length} latin faces`);

const rules = [];
for (const f of faces) {
  const slug = `${f.fam.toLowerCase().replace(/\s+/g, '-')}-${f.style === 'italic' ? 'italic-' : ''}${f.weight}.woff2`;
  const buf = Buffer.from(await (await fetch(f.src)).arrayBuffer());
  writeFileSync(`public/fonts/${slug}`, buf);
  console.log(`${slug} — ${(buf.length / 1024).toFixed(1)}KB`);
  rules.push(`@font-face {
  font-family: '${f.fam}';
  font-style: ${f.style};
  font-weight: ${f.weight};
  font-display: swap;
  src: url('/fonts/${slug}') format('woff2');
  unicode-range: ${f.range};
}`);
}

writeFileSync('src/styles/fonts.css', rules.join('\n\n') + '\n');
console.log('src/styles/fonts.css written');
