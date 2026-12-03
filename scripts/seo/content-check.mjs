// Control de calidad editorial de guías y actualidad.
// El esquema de Astro (src/content.config.ts) ya valida la estructura; esto
// comprueba las reglas que el esquema no ve.
//
//   node scripts/seo/content-check.mjs            reglas sobre el texto
//   node scripts/seo/content-check.mjs --online   además, que las fuentes respondan
//
// Sale con código 1 si hay errores. Los avisos no bloquean.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const online = process.argv.includes('--online');
const errors = [];
const warnings = [];
const today = new Date();

const read = (dir) => {
  const base = join(ROOT, 'src/content', dir);
  if (!existsSync(base)) return [];
  return readdirSync(base).filter((file) => file.endsWith('.md')).map((file) => {
    const raw = readFileSync(join(base, file), 'utf8').replace(/\r\n/g, '\n');
    const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    if (!match) { errors.push(`${dir}/${file}: sin frontmatter`); return null; }
    const [, front, body] = match;
    const field = (name) => front.match(new RegExp(`^${name}:\\s*"?(.*?)"?\\s*$`, 'm'))?.[1] ?? '';
    return { dir, file, slug: file.replace(/\.md$/, ''), front, body, field };
  }).filter(Boolean);
};

const guides = read('guias');
const news = read('actualidad');
const all = [...guides, ...news];
const slugs = { guias: new Set(guides.map((g) => g.slug)), actualidad: new Set(news.map((n) => n.slug)) };

// Rutas que existen fuera de las colecciones.
const pages = new Set(['/', '/servicios', '/desarrollo-web', '/marketing', '/software', '/branding', '/tarjetas-nfc-personalizadas', '/contacto', '/agendar-reunion', '/medir-nivel-digital', '/proyectos/de-zamorano', '/marketing-y-diseno-web-avila', '/marketing-y-diseno-web-toledo', '/guias', '/actualidad', '/privacidad', '/cookies', '/aviso-legal', '/condiciones-de-compra']);
for (const match of readFileSync(join(ROOT, 'src/data/card-uses.ts'), 'utf8').matchAll(/slug: '([^']+)'/g)) pages.add(`/tarjetas-nfc-personalizadas/${match[1]}`);

const words = (text) => text.replace(/[#>*_`[\]()-]/g, ' ').split(/\s+/).filter(Boolean).length;
const seen = new Map();
const launchEndsAt = readFileSync(join(ROOT, 'src/data/marketing-plans.ts'), 'utf8').match(/launchEndsAt = '([^']+)'/)?.[1] ?? '2000-01-01';
const launchEnded = today > new Date(launchEndsAt);

for (const item of all) {
  const id = `${item.dir}/${item.file}`;
  const isNews = item.dir === 'actualidad';
  const title = item.field('title');
  const h1 = item.field('h1');
  const description = item.field('description');
  const service = item.field('service');
  const published = new Date(item.field('published'));

  // Longitudes que se ven en Google.
  if (title.length > 70) warnings.push(`${id}: el título tiene ${title.length} caracteres; Google corta hacia los 60.`);
  if (description.length < 110) warnings.push(`${id}: la descripción tiene ${description.length} caracteres; mejor 140–165.`);
  if (!/altaria/i.test(title) && title.length <= 43) warnings.push(`${id}: el título no lleva la marca y tiene hueco para «| Altaria Lights».`);

  // Duplicados: dos páginas peleando por lo mismo.
  for (const key of [title.toLowerCase(), h1.toLowerCase()]) {
    if (seen.has(key)) errors.push(`${id}: título o h1 repetido con ${seen.get(key)}.`);
    seen.set(key, id);
  }

  // Fechas.
  if (Number.isNaN(published.getTime())) errors.push(`${id}: fecha de publicación inválida.`);
  else if (published > today) warnings.push(`${id}: fecha de publicación en el futuro (${item.field('published')}).`);

  // Extensión mínima: contenido flojo no posiciona ni lo citan las IAs.
  const count = words(item.body);
  const minimum = isNews ? 300 : 400;
  if (count < minimum) errors.push(`${id}: ${count} palabras; el mínimo es ${minimum}.`);
  else if (!isNews && count < 700) warnings.push(`${id}: ${count} palabras; candidata a ampliar con más respuestas útiles.`);

  // Regla de la casa: las tarjetas no llevan precio publicado.
  const cardLines = item.body.split('\n').filter((line) => /tarjeta|altaria cards|nfc/i.test(line) && /\d\s?€|€\s?\d|euros/i.test(line));
  for (const line of cardLines) errors.push(`${id}: precio junto a tarjetas («${line.trim().slice(0, 90)}…»). Las tarjetas no publican tarifa.`);
  if (service === 'tarjetas' && /\d\s?€/.test(item.body)) errors.push(`${id}: contenido de tarjetas con importes en €.`);

  // Precio de lanzamiento de reels caducado (src/data/marketing-plans.ts).
  if (launchEnded && /99\s?€/.test(item.body + item.front)) errors.push(`${id}: menciona el primer mes a 99 €, pero el precio de lanzamiento terminó el ${launchEndsAt.slice(0, 10)}.`);

  // Cifras sin respaldo (aviso): porcentajes en guías sin fuente enlazada en el párrafo.
  for (const paragraph of item.body.split(/\n{2,}/)) {
    if (/\d+(,\d+)?\s?%/.test(paragraph) && !/\]\(https?:\/\//.test(paragraph) && !isNews) {
      warnings.push(`${id}: porcentaje sin enlace a su fuente en el mismo párrafo: «${paragraph.trim().slice(0, 80)}…»`);
    }
  }

  // Enlaces internos que no existen.
  for (const [, href] of item.body.matchAll(/\]\((\/[^)\s#]*)/g)) {
    const path = href.replace(/\/$/, '') || '/';
    const [, section, slug] = path.match(/^\/(guias|actualidad)\/([^/]+)$/) ?? [];
    const ok = section ? slugs[section].has(slug) : pages.has(path);
    if (!ok) errors.push(`${id}: enlace interno roto → ${href}`);
  }
  for (const list of ['related', 'relatedGuides']) {
    const block = item.front.match(new RegExp(`^${list}:\\s*\\[(.*?)\\]`, 'm'))?.[1] ?? item.front.match(new RegExp(`^${list}:\\n((?:\\s+-.*\\n?)+)`, 'm'))?.[1] ?? '';
    for (const ref of block.match(/[a-z0-9-]{3,}/g) ?? []) if (!slugs.guias.has(ref)) errors.push(`${id}: ${list} apunta a una guía que no existe → ${ref}`);
  }

  // Actualidad: enlaza al menos a una guía o servicio y tiene fuentes.
  if (isNews) {
    if (!/\]\(\//.test(item.body)) warnings.push(`${id}: no enlaza a ninguna guía ni servicio de la web.`);
    if (!/^sources:/m.test(item.front)) errors.push(`${id}: sin fuentes.`);
  }

  // Muletillas de texto generado que restan credibilidad.
  for (const phrase of ['en el mundo actual', 'en la era digital', 'sin lugar a dudas', 'en conclusión', 'es importante destacar', 'cabe destacar', 'en resumen,', 'hoy en día más que nunca']) {
    if (item.body.toLowerCase().includes(phrase)) warnings.push(`${id}: muletilla «${phrase}».`);
  }
}

if (online) {
  const external = (item) => [
    ...[...item.front.matchAll(/url:\s*"?(https?:[^"\s]+)/g)].map((m) => m[1]),
    ...[...item.body.matchAll(/\]\((https?:[^)\s]+)\)/g)].map((m) => m[1]),
  ].map((url) => `${item.dir}/${item.file}	${url}`);
  const urls = [...new Set(all.flatMap(external))].map((entry) => entry.split("	"));
  await Promise.all(urls.map(async ([file, url]) => {
    try {
      const response = await fetch(url, { method: 'GET', redirect: 'follow', headers: { 'User-Agent': 'Mozilla/5.0 (compatible; AltariaContentCheck/1.0)' }, signal: AbortSignal.timeout(15000) });
      if (response.status >= 400 && ![401, 403, 429].includes(response.status)) errors.push(`${file}: el enlace externo responde ${response.status} → ${url}`);
    } catch (error) {
      warnings.push(`${file}: no se pudo comprobar el enlace (${error.name}) → ${url}`);
    }
  }));
}

for (const warning of warnings) console.log(`aviso  ${warning}`);
for (const error of errors) console.log(`ERROR  ${error}`);
console.log(`\n${all.length} piezas revisadas · ${errors.length} errores · ${warnings.length} avisos`);
process.exit(errors.length ? 1 : 0);
