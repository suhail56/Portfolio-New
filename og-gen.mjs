// Generates public/og-image.png (1200x630) — branded social share card.
import puppeteer from 'puppeteer-core';

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const html = `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Instrument+Serif:ital@1&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    width: 1200px; height: 630px;
    background: #0a0a0b;
    color: #edece7;
    font-family: 'Space Grotesk', sans-serif;
    position: relative;
    overflow: hidden;
    display: flex; flex-direction: column; justify-content: center;
    padding: 80px 90px;
  }
  .grid {
    position: absolute; inset: 0;
    background-image:
      linear-gradient(rgba(237,236,231,0.045) 1px, transparent 1px),
      linear-gradient(90deg, rgba(237,236,231,0.045) 1px, transparent 1px);
    background-size: 60px 60px;
  }
  .glow {
    position: absolute; top: -260px; right: -160px;
    width: 700px; height: 700px; border-radius: 50%;
    background: radial-gradient(circle, rgba(226,163,78,0.13) 0%, transparent 62%);
  }
  .mono {
    font-family: 'JetBrains Mono', monospace;
    font-size: 21px; letter-spacing: 0.16em; text-transform: uppercase;
    color: #7d7b72;
  }
  .accent { color: #e2a34e; }
  h1 {
    font-size: 92px; font-weight: 600; letter-spacing: -0.03em;
    line-height: 1.04; margin: 34px 0 40px;
  }
  h1 em {
    font-family: 'Instrument Serif', serif; font-style: italic;
    font-weight: 400; color: #e2a34e;
  }
  .row { display: flex; align-items: center; gap: 26px; }
  .chip {
    font-family: 'JetBrains Mono', monospace; font-size: 19px;
    letter-spacing: 0.1em; text-transform: uppercase; color: #b3b1a9;
    border: 1px solid rgba(237,236,231,0.14); padding: 12px 22px;
  }
  .brand {
    position: absolute; top: 72px; left: 90px;
    display: flex; align-items: center; gap: 16px;
    font-family: 'JetBrains Mono', monospace; font-size: 24px;
    letter-spacing: 0.12em; font-weight: 500;
  }
  .mark {
    width: 44px; height: 44px; background: #e2a34e; color: #14100a;
    display: grid; place-items: center; font-weight: 600; font-size: 26px;
  }
  .url {
    position: absolute; bottom: 72px; right: 90px;
    font-family: 'JetBrains Mono', monospace; font-size: 22px;
    color: #e2a34e; letter-spacing: 0.08em;
  }
  .status {
    position: absolute; bottom: 72px; left: 90px;
    display: flex; align-items: center; gap: 12px;
    font-family: 'JetBrains Mono', monospace; font-size: 18px;
    letter-spacing: 0.12em; text-transform: uppercase; color: #7d7b72;
  }
  .dot { width: 12px; height: 12px; border-radius: 50%; background: #4ade80; }
</style></head><body>
  <div class="grid"></div><div class="glow"></div>
  <div class="brand"><span class="mark">S</span><span>SUHAIL<span class="accent">.dev</span></span></div>
  <div class="mono"><span class="accent">Mohammed Suhail</span> — Senior Software Engineer</div>
  <h1>I build the systems<br>businesses <em>run on.</em></h1>
  <div class="row">
    <span class="chip">Java · Spring Boot</span>
    <span class="chip">PHP · Laravel</span>
    <span class="chip">AWS · Docker</span>
  </div>
  <div class="status"><span class="dot"></span>Open to opportunities — Dubai, UAE</div>
  <div class="url">suhaill.com</div>
  <script>document.fonts.ready.then(() => document.body.classList.add('ready'));</script>
</body></html>`;

const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'shell' });
const page = await browser.newPage();
await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
await page.setContent(html, { waitUntil: 'networkidle0', timeout: 30000 });
await page.evaluate(() => document.fonts.ready);
await new Promise((r) => setTimeout(r, 600));
await page.screenshot({ path: 'public/og-image.png' });
await browser.close();
console.log('public/og-image.png generated');
