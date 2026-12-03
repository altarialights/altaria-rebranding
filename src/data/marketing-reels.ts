/**
 * Reels reales que enseñamos en /marketing. Originales en
 * Desktop\VIDEOS ALTARIA (vídeo + portada). Vídeo y póster en
 * public/media/marketing/reels/ (540×960, H.264 con audio, faststart).
 * Solo trabajos entregados de verdad: nada de maquetas ni clientes inventados.
 */
export type MarketingReel = {
  id: string;
  client: string;
  sector: string;
  style: string;
  src: string;
  poster: string;
};

export const marketingReels: readonly MarketingReel[] = [
  {
    id: 'altaria-reservas',
    client: 'Altaria Lights',
    sector: 'Estudio digital',
    style: 'Personajes animados',
    src: '/media/marketing/reels/altaria-reservas.mp4',
    poster: '/media/marketing/reels/altaria-reservas.webp',
  },
  {
    id: 'galeria-bienestar-sala',
    client: 'Galería del Bienestar',
    sector: 'Herbolario y salas para profesionales',
    style: 'Animación ilustrada',
    src: '/media/marketing/reels/galeria-bienestar-sala.mp4',
    poster: '/media/marketing/reels/galeria-bienestar-sala.webp',
  },
  {
    id: 'jdl-barber-polvos',
    client: 'JDL Barber',
    sector: 'Barbería',
    style: 'Cómic animado',
    src: '/media/marketing/reels/jdl-barber-polvos.mp4',
    poster: '/media/marketing/reels/jdl-barber-polvos.webp',
  },
  {
    id: 'obi-palomitas',
    client: 'OBI no entiende',
    sector: 'Cuenta de humor en redes',
    style: 'Serie animada',
    src: '/media/marketing/reels/obi-palomitas.mp4',
    poster: '/media/marketing/reels/obi-palomitas.webp',
  },
] as const;
