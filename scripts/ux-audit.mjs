/**
 * Auditoría UX/UI de todas las páginas en muchos tamaños de pantalla.
 *
 * Busca, por página y viewport:
 *  - scroll horizontal de la página;
 *  - elementos que se salen de la pantalla sin que ningún ancestro los recorte;
 *  - texto que no cabe en su caja;
 *  - letra por debajo de 12 px (las etiquetas en mayúsculas se toleran a 10 px);
 *  - objetivos táctiles por debajo de 40 px en viewports táctiles;
 *  - errores de consola.
 *
 * Uso:  servir el build (dist/client) en local y después
 *       node scripts/ux-audit.mjs [filtro-de-página]
 * Salida: review/ux-audit/report.json y capturas en review/ux-audit/shots/.
 */
import { chromium } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';
import { assertLocalQaUrl } from './lib/local-qa-url.mjs';

const BASE = process.env.BASE_URL ?? 'http://127.0.0.1:4330';
assertLocalQaUrl(BASE);
const OUT = 'review/ux-audit';
mkdirSync(`${OUT}/shots`, { recursive: true });

const PAGES = [
  '/marketing-y-diseno-web-avila/', '/marketing-y-diseno-web-toledo/', '/', '/servicios/', '/marketing/', '/desarrollo-web/', '/software/', '/branding/',
  '/contacto/', '/agendar-reunion/', '/medir-nivel-digital/', '/proyectos/de-zamorano/',
  '/tarjetas-nfc-personalizadas/', '/tarjetas-reseñas-google/', '/aviso-legal/',
  '/privacidad/', '/cookies/', '/condiciones-de-compra/',
];

const VIEWPORTS = [
  { name: 'fold-280x653', width: 280, height: 653, touch: true },
  { name: 'se-320x568', width: 320, height: 568, touch: true },
  { name: 'android-360x640', width: 360, height: 640, touch: true },
  { name: 'iphone-390x844', width: 390, height: 844, touch: true },
  { name: 'pixel-412x915', width: 412, height: 915, touch: true },
  { name: 'phone-land-667x375', width: 667, height: 375, touch: true },
  { name: 'phone-land-844x390', width: 844, height: 390, touch: true },
  { name: 'phone-land-915x412', width: 915, height: 412, touch: true },
  { name: 'tablet-600x960', width: 600, height: 960, touch: true },
  { name: 'ipad-768x1024', width: 768, height: 1024, touch: true },
  { name: 'ipad-air-820x1180', width: 820, height: 1180, touch: true },
  { name: 'ipad-land-1024x768', width: 1024, height: 768, touch: true },
  { name: 'ipad-pro-land-1366x1024', width: 1366, height: 1024, touch: true },
  { name: 'netbook-1024x600', width: 1024, height: 600 },
  { name: 'laptop-short-1280x620', width: 1280, height: 620 },
  { name: 'laptop-1366x768', width: 1366, height: 768 },
  { name: 'laptop-1440x900', width: 1440, height: 900 },
  { name: 'laptop-scaled-1536x730', width: 1536, height: 730 },
  { name: 'desktop-1920x1080', width: 1920, height: 1080 },
  { name: 'wide-short-1920x600', width: 1920, height: 600 },
  { name: 'ultrawide-2560x1080', width: 2560, height: 1080 },
  { name: 'wide-short-2560x700', width: 2560, height: 700 },
  { name: 'ultrawide-3440x1440', width: 3440, height: 1440 },
  { name: 'square-1200x1200', width: 1200, height: 1200 },
];

const filter = process.argv[2];
const pages = filter ? PAGES.filter((path) => path.includes(filter)) : PAGES;
const viewportFilter = process.argv[3];
const viewports = viewportFilter ? VIEWPORTS.filter((vp) => vp.name.includes(viewportFilter)) : VIEWPORTS;

function inspectPage({ touch }) {
  const W = window.innerWidth;
  const desc = (el) => {
    const cls = typeof el.className === 'string'
      ? el.className.trim().split(/\s+/).filter((c) => c && !c.startsWith('astro-')).slice(0, 2).join('.')
      : '';
    const text = (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 30);
    return `${el.tagName.toLowerCase()}${cls ? '.' + cls : ''}${text ? ` «${text}»` : ''}`;
  };
  const visible = (el) => {
    if (el.closest('[hidden], [inert], [aria-hidden="true"]')) return false;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || Number(cs.opacity) === 0) return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };
  // Un ancestro con overflow distinto de visible recorta al hijo.
  const clippedHorizontally = (el) => {
    for (let node = el.parentElement; node && node !== document.documentElement; node = node.parentElement) {
      const cs = getComputedStyle(node);
      if (cs.overflowX !== 'visible' || cs.clipPath !== 'none' || cs.contain.includes('paint')) {
        const r = node.getBoundingClientRect();
        if (r.left >= -1 && r.right <= W + 1) return true;
      }
    }
    return false;
  };

  const result = { overflowX: 0, offscreen: [], textOverflow: [], smallText: [], smallTargets: [] };
  result.overflowX = Math.max(0, document.documentElement.scrollWidth - W);

  for (const el of document.body.querySelectorAll('*')) {
    if (!visible(el)) continue;
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    const ownText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    if ((r.right > W + 2 || r.left < -2) && cs.position !== 'fixed' && !clippedHorizontally(el)) {
      result.offscreen.push(`${desc(el)} [${Math.round(r.left)}…${Math.round(r.right)}]`);
    }
    if (ownText && cs.display !== 'inline' && cs.overflowX === 'visible' && el.scrollWidth > el.clientWidth + 2 && el.clientWidth > 0) {
      result.textOverflow.push(`${desc(el)} ${el.scrollWidth}>${el.clientWidth}`);
    }
    if (ownText) {
      const size = parseFloat(cs.fontSize);
      const label = cs.textTransform === 'uppercase' || el.textContent.trim().length <= 3;
      if (size < (label ? 10 : 12)) result.smallText.push(`${desc(el)} ${cs.fontSize}`);
    }
  }
  if (touch) {
    for (const el of document.body.querySelectorAll('a[href], button, summary, input, select, textarea, [role="button"]')) {
      if (!visible(el)) continue;
      const r = el.getBoundingClientRect();
      const inlineLink = el.tagName === 'A' && getComputedStyle(el).display === 'inline' && el.closest('p, li');
      if (!inlineLink && (r.height < 40 || r.width < 40)) result.smallTargets.push(`${desc(el)} ${Math.round(r.width)}×${Math.round(r.height)}`);
    }
  }
  const dedupe = (list) => [...new Set(list)].slice(0, 15);
  result.offscreen = dedupe(result.offscreen);
  result.textOverflow = dedupe(result.textOverflow);
  result.smallText = dedupe(result.smallText);
  result.smallTargets = dedupe(result.smallTargets);
  return result;
}

const browser = await chromium.launch({ executablePath: process.env.PW_CHROME || undefined });
const report = [];
const CONCURRENCY = Number(process.env.AUDIT_CONCURRENCY ?? 4);

async function auditViewport(vp) {
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: 1,
    isMobile: Boolean(vp.touch) && vp.width < 1024,
    hasTouch: Boolean(vp.touch),
  });
  // Sin banner de cookies: tapa media pantalla y no es lo que se audita.
  await context.addInitScript(() => {
    try { localStorage.setItem('altaria_cookie_consent', JSON.stringify({ status: 'rejected', analytics: false, timestamp: new Date().toISOString(), version: '2' })); } catch {}
  });
  for (const path of pages) {
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(String(error.message).slice(0, 160)));
    page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text().slice(0, 160)); });
    try {
      await page.goto(BASE + encodeURI(path), { waitUntil: 'load', timeout: 30000 });
    } catch (error) {
      report.push({ path, viewport: vp.name, fatal: String(error.message).slice(0, 200) });
      await page.close();
      continue;
    }
    await page.waitForTimeout(700);
    // Recorre la página para disparar las animaciones de entrada.
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    const step = Math.max(600, vp.height * 1.5);
    for (let y = 0; y < height; y += step) {
      await page.evaluate((top) => window.scrollTo(0, top), y);
      await page.waitForTimeout(40);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(400);
    await page.evaluate(() => document.getAnimations().forEach((a) => { try { if (a.effect?.getComputedTiming().iterations !== Infinity) a.finish(); } catch {} }));
    const top = await page.evaluate(inspectPage, { touch: Boolean(vp.touch) });
    const slug = (path.replace(/[\/]+/g, '-').replace(/^-|-$/g, '') || 'home').normalize('NFD').replace(/[^\w-]/g, '');
    await page.screenshot({ path: `${OUT}/shots/${slug}__${vp.name}.png` });
    report.push({ path, viewport: vp.name, ...top, errors: [...new Set(errors)].slice(0, 5) });
    await page.close();
  }
  await context.close();
  writeFileSync(`${OUT}/report.json`, JSON.stringify(report, null, 2));
}

const queue = [...viewports];
await Promise.all(Array.from({ length: CONCURRENCY }, async () => {
  while (queue.length) await auditViewport(queue.shift());
}));

await browser.close();
writeFileSync(`${OUT}/report.json`, JSON.stringify(report, null, 2));

// Resumen por consola: solo lo que tiene problemas.
for (const row of report) {
  const problems = [];
  if (row.fatal) problems.push(`FATAL ${row.fatal}`);
  if (row.overflowX) problems.push(`scroll-x +${row.overflowX}px`);
  if (row.offscreen?.length) problems.push(`fuera: ${row.offscreen.length}`);
  if (row.textOverflow?.length) problems.push(`texto: ${row.textOverflow.length}`);
  if (row.smallText?.length) problems.push(`letra: ${row.smallText.length}`);
  if (row.smallTargets?.length) problems.push(`táctil: ${row.smallTargets.length}`);
  if (row.errors?.length) problems.push(`errores: ${row.errors.length}`);
  if (problems.length) console.log(`${row.path} @ ${row.viewport}: ${problems.join(' · ')}`);
}
console.log(`\n${report.length} combinaciones auditadas.`);
