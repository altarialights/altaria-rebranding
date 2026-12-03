/**
 * Paquetes mensuales de contenido (reels). Fuente única de precios:
 * la web de marketing los pinta desde aquí y el PDF de oferta debe salir
 * de estos mismos datos.
 *
 * Precios mensuales, IVA no incluido.
 */

/** Fin del precio de lanzamiento. A partir de aquí el primer paquete pasa a `price`. */
export const launchEndsAt = '2026-12-31T23:59:59+01:00';

export type MarketingPlan = {
  id: 'lanzamiento' | 'impulso' | 'crecimiento' | 'partner';
  name: string;
  tagline: string;
  /** Precio normal, en euros al mes. */
  price: number;
  /** Precio durante el lanzamiento, si lo hay. */
  launchPrice?: number;
  /** Precio del primer mes, si es distinto. */
  firstMonthPrice?: number;
  /** Nota corta bajo el precio (p. ej. cómo se pasa desde el paquete anterior). */
  note?: string;
  featured?: boolean;
  features: readonly string[];
};

export const marketingPlans: readonly MarketingPlan[] = [
  {
    id: 'lanzamiento',
    name: 'Esencial',
    tagline: 'Tus reels hechos y publicados, sin que tengas que pensar en ello.',
    price: 249,
    launchPrice: 149,
    firstMonthPrice: 99,
    features: [
      '8 reels al mes, con los vídeos que grabas con el móvil o animados por nosotros',
      'Publicación programada en Instagram y TikTok',
      'Tu única tarea: decir sí o no a cada reel por WhatsApp',
      'Sin reuniones',
      '1 ronda de cambios por reel',
    ],
  },
  {
    id: 'impulso',
    name: 'Impulso',
    tagline: 'El siguiente paso: casi el doble de reels y las ideas las ponemos nosotros.',
    price: 349,
    note: '¿Ya tienes Esencial? Pasar es un mensaje: mismo grupo, mismo estilo.',
    features: [
      'Todo lo de Esencial',
      '15 reels al mes',
      'Ideas y guiones escritos por nosotros',
      'Calendario mensual de contenido',
      'Resumen mensual de qué ha funcionado',
      'Sigues sin reuniones: todo por WhatsApp',
      'La mascota de tu negocio, incluida',
    ],
  },
  {
    id: 'crecimiento',
    name: 'Crecimiento',
    tagline: 'Contenido con plan: sabemos qué publicar y por qué.',
    price: 790,
    features: [
      '25 reels al mes',
      'Reunión mensual de estrategia',
      'Guiones escritos por nosotros',
      'Calendario mensual de contenido',
      'Publicación en Instagram, TikTok y YouTube Shorts',
      '4 carruseles al mes',
      '3 historias a la semana',
      'Informe mensual de métricas',
      'La mascota de tu negocio, incluida',
      '1 ronda de cambios por reel',
    ],
  },
  {
    id: 'partner',
    name: 'Partner',
    tagline: 'Tu equipo de contenido: estrategia, producción y venta.',
    price: 1190,
    featured: true,
    features: [
      'Todo lo de Crecimiento',
      '12 historias a la semana pensadas para vender',
      '10 carruseles al mes',
      'Resumen semanal de métricas',
      'Varias versiones del gancho para ver cuál funciona',
      '2 rondas de cambios y entrega prioritaria en 48 h',
    ],
  },
] as const;

/** Paquete único, sin mensualidad. */
export const mascotPack = {
  name: 'Tu mascota',
  price: 60,
  tagline: 'Creamos el personaje de tu negocio. Es tuyo: úsalo en tus reels y en todo lo que quieras.',
  /** Dónde la puede usar el cliente. */
  uses: ['Reels y redes', 'Logo o cartel', 'Pegatinas', 'Carta y menús', 'Bolsas y envases', 'Camisetas'],
  includes: [
    '1 personaje propio, con los colores y el carácter de tu negocio',
    '4 poses o expresiones (por ejemplo: saluda, celebra, señala y piensa)',
    '2 rondas de cambios',
    'Archivos en PNG sin fondo, en alta resolución, y en vector para imprimir a cualquier tamaño',
    'Pago único: sin mensualidad ni permanencia',
  ],
  limits: 'El pack no incluye vídeos ni animaciones, ni el rediseño de tu logo actual ni el registro de marca.',
  more: 'La mascota es el principio, no el final. ¿Quieres vídeos con ella, animaciones o más PNG? Cuéntanos qué necesitas y te armamos la propuesta rápido.',
  includedNote: 'Incluida gratis en Impulso, Crecimiento y Partner.',
} as const;

/** Condiciones del reel de prueba gratis. */
export const demoReelTerms = ['Uno por negocio', 'Animado, de hasta 15 segundos', 'Con la información que nos pases', 'Sin rondas de cambios'] as const;

export const plansFinePrint = 'Precios mensuales, IVA no incluido. Permanencia mínima de 3 meses.';

/** 1190 → «1.190 €». Intl en es-ES no agrupa los números de cuatro cifras. */
export const formatEuros = (value: number) =>
  `${String(value).replace(/\B(?=(\d{3})+(?!\d))/g, '.')} €`;
