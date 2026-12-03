/**
 * Cada guía empuja a un servicio. Aquí vive el copy de esa llamada a la
 * acción y la etiqueta del tema, para que los .md solo lleven contenido.
 */
import { launchEndsAt } from './marketing-plans';

const launchActive = Date.now() < Date.parse(launchEndsAt);

export type GuideService = 'tarjetas' | 'web' | 'marketing' | 'local';

export const guideServices: Record<GuideService, { label: string; ctaTitle: string; ctaText: string; ctaLabel: string; href: string }> = {
  tarjetas: {
    label: 'Tarjetas NFC + QR',
    ctaTitle: 'Tu tarjeta NFC + QR, diseñada y configurada',
    ctaText: 'Reseñas, contacto VCF, carta, WhatsApp o tu producto. Cuéntanos tu idea y te pasamos presupuesto sin compromiso.',
    ctaLabel: 'Ver Altaria Cards',
    href: '/tarjetas-nfc-personalizadas',
  },
  web: {
    label: 'Webs',
    ctaTitle: 'Una web que trae reservas y clientes',
    ctaText: 'Rápida, pensada para el móvil y con SEO básico incluido. Desde 400 € + 10 €/mes.',
    ctaLabel: 'Ver desarrollo web',
    href: '/desarrollo-web',
  },
  marketing: {
    label: 'Reels y redes',
    ctaTitle: 'Tus reels hechos y publicados',
    ctaText: launchActive ? 'Tu única tarea es decir sí o no por WhatsApp. Primer mes a 99 € + IVA y reel de prueba gratis.' : 'Tu única tarea es decir sí o no por WhatsApp. Desde 249 € + IVA al mes y reel de prueba gratis.',
    ctaLabel: 'Ver reels y marketing',
    href: '/marketing',
  },
  local: {
    label: 'Negocio local',
    ctaTitle: '¿Te ayudamos a que te encuentren?',
    ctaText: 'Web, ficha de Google, reseñas y contenido para negocios de Ávila y Toledo.',
    ctaLabel: 'Hablemos',
    href: '/contacto',
  },
};

export const guidesIntro = {
  title: 'Guías para negocios locales: Google, reseñas, webs y redes | Altaria Lights',
  description: 'Respuestas claras a lo que nos preguntan los negocios: cómo conseguir reseñas en Google, tarjetas NFC y VCF, la web de un restaurante, Google Maps y reels.',
  eyebrow: 'Guías',
  heading: 'Lo que nos preguntan los negocios, respondido',
  lead: 'Reseñas en Google, tarjetas NFC, webs, Google Maps y reels. Sin humo ni tecnicismos: lo que hacemos cada día, explicado para que puedas aplicarlo.',
};

export const formatGuideDate = (date: Date) => date.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
