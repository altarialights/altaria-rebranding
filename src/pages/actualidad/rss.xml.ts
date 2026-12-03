import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { newsIntro } from '../../data/news';

const escape = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** RSS de Actualidad y guías: lo leen agregadores y algunos buscadores de IA. */
export const GET: APIRoute = async ({ site }) => {
  if (!site) throw new Error('Astro site must be configured to generate the RSS feed.');
  const news = (await getCollection('actualidad', ({ data }) => !data.draft)).map((item) => ({ url: `/actualidad/${item.id}`, title: item.data.h1, description: item.data.description, date: item.data.published }));
  const guides = (await getCollection('guias')).map((item) => ({ url: `/guias/${item.id}`, title: item.data.h1, description: item.data.description, date: item.data.updated ?? item.data.published }));
  const entries = [...news, ...guides].sort((a, b) => b.date.getTime() - a.date.getTime()).slice(0, 40);
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>Altaria Lights · Actualidad y guías para negocios locales</title>
<link>${new URL('/actualidad', site).href}</link>
<atom:link href="${new URL('/actualidad/rss.xml', site).href}" rel="self" type="application/rss+xml" />
<description>${escape(newsIntro.description)}</description>
<language>es-ES</language>
${entries.map((entry) => `<item>
<title>${escape(entry.title)}</title>
<link>${new URL(entry.url, site).href}</link>
<guid>${new URL(entry.url, site).href}</guid>
<pubDate>${entry.date.toUTCString()}</pubDate>
<description>${escape(entry.description)}</description>
</item>`).join('\n')}
</channel>
</rss>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
