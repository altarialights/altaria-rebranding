import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Guías: respuestas a las preguntas que hacen nuestros clientes antes de
 * comprar. Cada una apunta a un servicio y cierra con su FAQ, que va al
 * schema FAQPage. Regla del proyecto: cero datos inventados — ni
 * estadísticas sin fuente, ni clientes, ni resultados.
 */
const guias = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guias' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(170),
    h1: z.string(),
    lead: z.string(),
    service: z.enum(['tarjetas', 'web', 'marketing', 'local']),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    related: z.array(z.string()).default([]),
  }),
});

export const collections = { guias };
