// Avisa a Bing (y al resto de buscadores de IndexNow: Yandex, Seznam, Naver)
// de las URLs del sitemap. Bing alimenta a ChatGPT y Copilot, así que cuanto
// antes vea lo nuevo, antes puede citarlo.
// Uso: node scripts/seo/indexnow.mjs [https://altarialights.com]
const SITE = (process.argv[2] || 'https://altarialights.com').replace(/\/$/, '');
const KEY = '3fcd72df21d5314f73ffa9d4f6c7c64d';

const text = async (url) => { const response = await fetch(url); if (!response.ok) throw new Error(`${url} → ${response.status}`); return response.text(); };
const locs = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);

const index = await text(`${SITE}/sitemap-index.xml`);
const urls = (await Promise.all(locs(index).map(async (sitemap) => locs(await text(sitemap))))).flat();
const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow: ${urls.length} URLs → ${response.status} ${response.statusText}`);
if (response.status >= 400) process.exit(1);
