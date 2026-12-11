import puppeteer from 'puppeteer-core';

const browser = await puppeteer.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: 'shell',
});
const page = await browser.newPage();
await page.setViewport({ width: 1200, height: 900 });

for (const slug of ['creative-city', 'rider-souq', 'zone-msp']) {
  await page.goto(`http://localhost:4321/projects/${slug}`, { waitUntil: 'networkidle0' });
  const counts = await page.evaluate(() => ({
    lines: document.querySelectorAll('.case-diagram line').length,
    texts: document.querySelectorAll('.case-diagram text').length,
  }));
  console.log(slug, JSON.stringify(counts));
}

// CV page: render + print-emulation audit
await page.goto('http://localhost:4321/cv', { waitUntil: 'networkidle0' });
const cvScreen = await page.evaluate(() => ({
  h1: !!document.querySelector('h1'),
  sections: document.querySelectorAll('section, .cv-section').length,
  fontsLoaded: document.fonts.status,
}));
console.log('cv screen:', JSON.stringify(cvScreen));
await page.screenshot({ path: 'qa/cv-screen.png', fullPage: true });
await page.emulateMediaType('print');
await new Promise((r) => setTimeout(r, 300));
const cvPrint = await page.evaluate(() => ({
  chromeVisible: !!document.querySelector('.site-nav, .palette-backdrop, footer.footer'),
}));
console.log('cv print chrome elements found:', JSON.stringify(cvPrint));
await page.screenshot({ path: 'qa/cv-print.png', fullPage: true });
await page.pdf({ path: 'qa/cv-print.pdf', format: 'A4', printBackground: true });
await browser.close();
console.log('done');
