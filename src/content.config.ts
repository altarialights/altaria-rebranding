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

/**
 * Actualidad: novedades que afectan a los sectores con los que trabajamos
 * (hostelería, alojamiento rural, comercio local, profesionales). Cada pieza
 * se apoya en fuentes verificables, obligatorias en el esquema: sin fuente
 * no hay noticia. Lo que aportamos es el «qué significa para tu negocio».
 */
const actualidad = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/actualidad' }),
  schema: z.object({
    title: z.string().max(70),
    description: z.string().min(70).max(170),
    h1: z.string(),
    lead: z.string(),
    sectors: z.array(z.enum(['hosteleria', 'alojamiento', 'comercio', 'profesionales', 'todos'])).min(1),
    service: z.enum(['tarjetas', 'web', 'marketing', 'local']),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    /** Lo que tiene que hacer el lector, en frases cortas. */
    takeaways: z.array(z.string()).min(2).max(5),
    sources: z.array(z.object({
      title: z.string(),
      publisher: z.string(),
      url: z.string().url(),
      date: z.coerce.date().optional(),
    })).min(1),
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    relatedGuides: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { guias, actualidad };
