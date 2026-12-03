/**
 * Capturas del hero de la home a lo largo del scroll, en pantallas normales
 * y raras (muy anchas y bajas, netbooks, móviles en horizontal…), para cada
 * nivel de rendimiento.
 *
 * Uso:  servir dist/client en local y después
 *       node scripts/hero-audit.mjs [filtro-viewport] [tier]
 * Salida: review/hero-audit/<tier>/<viewport>__<progreso>.png
 */
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import { assertLocalQaUrl } from './lib/local-qa-url.mjs';

const BASE = process.env.BASE_URL ?? 'http://127.0.0.1:4330';
assertLocalQaUrl(BASE);

const VIEWPORTS = [
  { name: '1024x600', width: 1024, height: 600 },
  { name: '1280x620', width: 1280, height: 620 },
  { name: '1366x768', width: 1366, height: 768 },
  { name: '1440x900', width: 1440, height: 900 },
  { name: '1920x1080', width: 1920, height: 1080 },
  { name: '1920x600', width: 1920, height: 600 },
  { name: '2560x700', width: 2560, height: 700 },
  { name: '3440x1440', width: 3440, height: 1440 },
  { name: '1200x1200', width: 1200, height: 1200 },
  { name: '280x653', width: 280, height: 653, touch: true },
  { name: '390x844', width: 390, height: 844, touch: true },
  { name: '844x390', width: 844, height: 390, touch: true },
  { name: '768x1024', width: 768, height: 1024, touch: true },
];

const PROGRESS = [0, 0.013, 0.065, 0.13, 0.16, 0.23, 0.3, 0.46, 0.59, 0.735, 0.825, 0.915, 0.97];
const RESPONSIVE_STOPS = [0, 0.5, 1, 1.5, 2, 2.5, 3];

const vpFilter = process.argv[2];
const tier = process.argv[3] ?? 'full';
const OUT = `review/hero-audit/${tier}`;
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({
  executablePath: process.env.PW_CHROME || undefined,
  args: ['--hide-scrollbars'],
});

for (const vp of VIEWPORTS.filter((v) => !vpFilter || v.name.includes(vpFilter))) {
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    isMobile: Boolean(vp.touch),
    hasTouch: Boolean(vp.touch),
  });
  await context.addInitScript(() => {
    try { localStorage.setItem('altaria_cookie_consent', JSON.stringify({ status: 'rejected', analytics: false, timestamp: new Date().toISOString(), version: '2' })); } catch {}
  });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(`${BASE}/?perf=${tier}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  const mode = await page.evaluate(() => (document.querySelector('[data-hero]') ? 'desktop' : 'responsive'));
  if (mode === 'desktop') {
    for (const p of PROGRESS) {
      await page.evaluate((frac) => {
        const hero = document.querySelector('[data-hero]');
        const travel = hero.getBoundingClientRect().height - window.innerHeight;
        window.scrollTo(0, travel * frac);
      }, p);
      await page.waitForTimeout(700);
      await page.screenshot({ path: `${OUT}/${vp.name}__${String(p).padEnd(5, '0')}.png` });
    }
  } else {
    for (const s of RESPONSIVE_STOPS) {
      await page.evaluate((screens) => window.scrollTo(0, window.innerHeight * screens), s);
      await page.waitForTimeout(600);
      await page.screenshot({ path: `${OUT}/${vp.name}__r${s}.png` });
    }
  }
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  console.log(`${vp.name} [${mode}] overflowX=${overflow}${errors.length ? ' errores: ' + errors.slice(0, 3).join(' | ') : ''}`);
  await context.close();
}
await browser.close();
