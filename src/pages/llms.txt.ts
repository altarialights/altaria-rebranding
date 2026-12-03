import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { cardUsePages } from '../data/card-uses';
import { launchEndsAt } from '../data/marketing-plans';
import { business, businessAreaLabel, businessBaseLabel } from '../data/business';
import { fullName, team } from '../data/team';

export const GET: APIRoute = async ({ site }) => {
  if (!site) throw new Error('Astro site must be configured to generate llms.txt.');

  const url = (pathname: string) => new URL(pathname, site).href;
  const NL = String.fromCharCode(10);
  const guides = (await getCollection('guias')).sort((a, b) => a.data.h1.localeCompare(b.data.h1, 'es'));
  const news = (await getCollection('actualidad', ({ data }) => !data.draft)).sort((a, b) => b.data.published.getTime() - a.data.published.getTime()).slice(0, 12);
  const body = `# Altaria Lights

> Altaria Lights es un estudio digital fundado por Martín Camarero que ayuda a negocios y empresas a construir, mejorar y conectar toda su parte digital.

Trabajamos especialmente con negocios que desarrollan su actividad en el mundo físico y necesitan trasladar, mejorar o ampliar esa actividad mediante tecnología. Combinamos desarrollo web, marketing digital, software a medida, automatización y branding para mejorar su presencia, captación de clientes, operaciones y marca.

## Dónde trabajamos

Trabajamos con negocios de las provincias de ${businessAreaLabel}, y nos movemos por las dos para grabar y para reunirnos. Base actual: ${businessBaseLabel}. Localidades habituales: ${business.towns.join(', ')}.

- [Marketing y diseño web en Ávila](${url('/marketing-y-diseno-web-avila')})
- [Marketing y diseño web en Toledo](${url('/marketing-y-diseno-web-toledo')})

## Equipo

${team.map((member) => `- ${fullName(member)}: ${member.role}`).join(NL)}

No somos exclusivamente una agencia de marketing, una empresa de desarrollo web o una empresa de software. Podemos trabajar distintas áreas digitales de un negocio y conectarlas dentro de una misma estrategia.

## Servicios

- [Todos los servicios](${url('/servicios')}): visión completa de las soluciones digitales de Altaria Lights.
- [Desarrollo web](${url('/desarrollo-web')}): experiencias web modernas orientadas a imagen, conversión, velocidad y facilidad de uso.
- [Reels y redes sociales](${url('/marketing')}): reels y contenido mensual para redes sociales, con publicación y métricas. Cuatro paquetes mensuales con precio público${Date.now() < Date.parse(launchEndsAt) ? ' (el primer mes de Esencial, 99 €)' : ' desde 249 € + IVA al mes'}, reel de prueba gratis (uno por negocio) y un pack único de mascota por 60 €, incluida en los paquetes desde Impulso.
- [Software a medida](${url('/software')}): herramientas y automatizaciones para organizar procesos, ahorrar tiempo, reducir errores y operar mejor.
- [Branding](${url('/branding')}): identidades coherentes en entornos digitales y físicos.

## Producto

- [Altaria Cards](${url('/tarjetas-nfc-personalizadas')}): tarjetas NFC + QR personalizadas para reseñas de Google, contacto, redes sociales, WhatsApp, reservas y cartas digitales. Las diseñamos y configuramos nosotros; el presupuesto se pide por WhatsApp.
${cardUsePages.map((page) => `- [${page.eyebrow}](${url(`/tarjetas-nfc-personalizadas/${page.slug}`)}): ${page.description}`).join(NL)}

## Caso real

- [De Zamorano](${url('/proyectos/de-zamorano')}): restaurante de Navaluenga (Ávila): web, reservas online, carta digital, SEO local, vídeos para redes, tarjetas de reseñas y de contacto, sistema de hostelería y club de fidelización.

## Guías para negocios

${guides.map((guide) => `- [${guide.data.h1}](${url(`/guias/${guide.id}`)}): ${guide.data.description}`).join(NL)}

## Actualidad para negocios locales

Novedades de Google, normativa y redes que afectan a hostelería, alojamientos rurales y comercio local, siempre con sus fuentes: ${url('/actualidad')}

${news.map((item) => `- [${item.data.h1}](${url(`/actualidad/${item.id}`)}) (${item.data.published.toISOString().slice(0, 10)}): ${item.data.description}`).join(NL)}

## Contacto

- [Contactar con Altaria Lights](${url('/contacto')})
- Teléfono y WhatsApp: ${business.phone}
- Email: ${business.email}
${business.socials.map((social) => `- ${social.label}: ${social.url}`).join(NL)}
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
