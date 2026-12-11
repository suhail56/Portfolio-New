// Visual QA — screenshots the site at desktop/tablet/mobile widths.
// Usage: node qa-shots.mjs [url]   (dev server must be running)
import puppeteer from 'puppeteer-core';
import { mkdirSync } from 'node:fs';

const base = process.argv[2] || 'http://localhost:4321';
mkdirSync('qa', { recursive: true });

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const views = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
];

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'shell',
  args: ['--hide-scrollbars', '--force-device-scale-factor=1'],
});

for (const v of views) {
  const page = await browser.newPage();
  await page.setViewport({ width: v.width, height: v.height });
  await page.goto(base, { waitUntil: 'networkidle0', timeout: 30000 });
  // force all reveals visible for full-page captures
  await page.evaluate(() => {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
    window.scrollTo(0, document.body.scrollHeight);
  });
  await new Promise((r) => setTimeout(r, 1200));
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise((r) => setTimeout(r, 400));

  await page.screenshot({ path: `qa/${v.name}-full.png`, fullPage: true });
  await page.screenshot({ path: `qa/${v.name}-hero.png` });

  // hit-test: verify key interactive elements actually receive clicks
  // (catches invisible-overlay regressions that screenshots can't)
  const hits = await page.evaluate(() => {
    const probe = (sel) => {
      const el = document.querySelector(sel);
      if (!el) return 'missing';
      const r = el.getBoundingClientRect();
      if (r.width === 0) return 'hidden'; // display:none at this viewport — not a failure
      const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      return el.contains(hit) || hit === el ? 'ok' : `BLOCKED by ${hit?.tagName}.${hit?.className}`;
    };
    return {
      heroCTA: probe('.hero-actions .btn-primary'),
      navBrand: probe('.brand'),
      termInput: probe('#term-input'),
      contactSubmit: probe('#form-submit'),
    };
  });
  const failures = Object.entries(hits).filter(([, v]) => v.startsWith('BLOCKED'));
  if (failures.length) {
    console.error(`HIT-TEST FAILURES [${v.name}]:`, JSON.stringify(hits));
    process.exitCode = 1;
  } else {
    console.log(`hit-test ok [${v.name}]:`, JSON.stringify(hits));
  }

  // individual sections
  for (const id of ['about', 'experience', 'work', 'stack', 'terminal', 'contact']) {
    const el = await page.$(`#${id}`);
    if (el) {
      await el.scrollIntoView();
      await new Promise((r) => setTimeout(r, 500));
      await page.screenshot({ path: `qa/${v.name}-${id}.png` });
    }
  }
  await page.close();
}

// case study page — desktop only
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto(`${base}/projects/cc-portal`, { waitUntil: 'networkidle0', timeout: 30000 });
await page.evaluate(() => {
  document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
});
await new Promise((r) => setTimeout(r, 800));
await page.screenshot({ path: 'qa/case-study.png', fullPage: true });
await page.close();

await browser.close();
console.log('QA screenshots saved to qa/');
