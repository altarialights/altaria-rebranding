// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import { resolve } from 'node:path';

// Local Astro commands must never merge the project's production .env.
const vercelProduction = process.env.VERCEL === '1' && process.env.VERCEL_ENV === 'production';

const sitemapPaths = new Set([
  '/',
  '/servicios',
  '/desarrollo-web',
  '/marketing',
  '/software',
  '/branding',
  '/tarjetas-nfc-personalizadas',
  '/contacto',
  '/agendar-reunion',
  '/medir-nivel-digital',
  '/proyectos/de-zamorano',
  '/marketing-y-diseno-web-avila',
  '/marketing-y-diseno-web-toledo',
]);

export default defineConfig({
  site: 'https://altarialights.com',
  vite: vercelProduction ? {} : { envDir: resolve('review/empty-env') },
  trailingSlash: 'never',
  integrations: [
    sitemap({
      filter(page) {
        const pathname = decodeURI(new URL(page).pathname).replace(/\/$/, '') || '/';
        return sitemapPaths.has(pathname) || ['/guias', '/actualidad', '/tarjetas-nfc-personalizadas'].some((section) => pathname === section || (pathname.startsWith(`${section}/`) && !pathname.endsWith('.xml')));
      },
      serialize(item) {
        const url = new URL(item.url);
        url.pathname = url.pathname === '/' ? '/' : url.pathname.replace(/\/$/, '');
        item.url = url.href;
        return item;
      },
    }),
  ],
  // Vercel only handles routes that explicitly opt out of prerendering.
  // The rest of the site keeps Astro's default static output.
  adapter: vercel({ maxDuration: 60 }),
  server: { port: 4321, host: true },
  build: { inlineStylesheets: 'auto' },
});
