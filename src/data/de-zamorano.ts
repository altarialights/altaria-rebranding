/**
 * Caso De Zamorano: lo que se hizo y lo que dijo el cliente.
 *
 * Sin cifras. Las métricas que había (+132 %, +58 %…) no salían de ninguna
 * medición y se retiraron el 2026-12-03 (regla 2 de CLAUDE.md: cero datos
 * inventados). Si algún día hay datos reales de Analytics o de su sistema
 * de reservas, se añaden aquí con su fuente y su periodo.
 *
 * La lista de trabajos la confirmó el cliente (Martín) el 2026-12-03.
 */
export type CaseIcon =
  | 'web' | 'calendar' | 'menu' | 'pin' | 'video' | 'star' | 'card' | 'system' | 'heart';

export type CaseDeliverable = {
  title: string;
  detail: string;
  icon: CaseIcon;
  /** Ilustración para la página del caso. */
  image: string;
};

export const deZamoranoDeliverables: readonly CaseDeliverable[] = [
  { title: 'Web propia', detail: 'Rápida, cuidada y pensada para el móvil', icon: 'web', image: '/media/de-zamorano/optimized/portatil-web-480.webp' },
  { title: 'Reservas online', detail: 'Directas, desde su propia web', icon: 'calendar', image: '/media/de-zamorano/optimized/calendario-480.webp' },
  { title: 'Carta digital', detail: 'Fácil de consultar y de cambiar', icon: 'menu', image: '/media/de-zamorano/optimized/carta-480.webp' },
  { title: 'SEO local', detail: 'Para que le encuentren en la zona', icon: 'pin', image: '/media/de-zamorano/optimized/google-maps-480.webp' },
  { title: 'Vídeos para redes', detail: 'Reels con su cocina, su sala y su gente', icon: 'video', image: '/media/marketing/optimized/hero-720.webp' },
  { title: 'Tarjetas de reseñas', detail: 'Un toque con el móvil y a Google', icon: 'star', image: '/media/tarjetas/optimized/tarjeta-320.webp' },
  { title: 'Tarjetas de contacto', detail: 'Tarjetas NFC personales para el equipo', icon: 'card', image: '/media/altaria-cards/optimized/cards-hero-480.webp' },
  { title: 'Sistema de hostelería', detail: 'Software para gestionar el día a día', icon: 'system', image: '/media/software/optimized/contento-360.webp' },
  { title: 'Club de fidelización', detail: 'Para que vuelvan, con avisos y promociones', icon: 'heart', image: '/media/software/optimized/beneficio-5-320.webp' },
];

/** Los cuatro que van donde solo caben cuatro (franja de /servicios, cabecera del caso). */
export const deZamoranoHighlights: readonly CaseDeliverable[] = ['Web propia', 'Vídeos para redes', 'Sistema de hostelería', 'Club de fidelización']
  .map((title) => deZamoranoDeliverables.find((item) => item.title === title)!)
  .filter(Boolean);

/** Trazos de 24×24 para los iconos de arriba (stroke, sin relleno). */
export const deliverableIconPath: Record<CaseIcon, string> = {
  web: 'M3.5 5.5h17v11h-17zM9 20h6M12 16.5V20',
  calendar: 'M4 7.5h16v12H4zM7 3.5v7M17 3.5v7M4 11h16',
  menu: 'M6 3.5h12v17H6zM9 8h6M9 11.5h6M9 15h4',
  pin: 'M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11zM12 12.2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4z',
  video: 'M4 6.5h11v11H4zM15 10l5-3v10l-5-3',
  star: 'm12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z',
  card: 'M3.5 6h17v12h-17zM7 14.5h5M15.5 9.5a2 2 0 0 1 0 4M17.5 8a4 4 0 0 1 0 7',
  system: 'M4 4.5h16v10H4zM8 19.5h8M12 14.5v5M7.5 11l2.5-2.5 2 2 4-4',
  heart: 'M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.4a4.2 4.2 0 0 1 7.5 2.4C19.5 15.4 12 20 12 20z',
};

/** Reseña real del cliente. */
export const deZamoranoTestimonial = {
  quote: 'Altaria Lights entendió nuestras necesidades y superó nuestras expectativas.',
  author: 'Alfredo Zamorano',
  role: 'Director General, De Zamorano',
  avatar: '/media/de-zamorano/optimized/alfredo-160.jpg',
} as const;

/** «web, reservas online, carta digital, …» para frases. */
export const deZamoranoSummary =
  'web, reservas online, carta digital, SEO local, vídeos para redes, tarjetas de reseñas y de contacto, un sistema de hostelería y un club de fidelización';
