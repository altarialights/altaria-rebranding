import { marketingReels } from './marketing-reels';

/**
 * Reels que puede enseñar el móvil del hero: los mismos cuatro de
 * /marketing, en un corte corto y mudo (los 12 primeros segundos, el gancho)
 * para no cargar 3–6 MB en la portada. Archivos en public/media/hero-reels/,
 * generados con ffmpeg a partir de los originales.
 *
 * Cada carga elige uno al azar.
 */
export type HeroReel = {
  id: string;
  label: string;
  poster: string;
  full: string;
  balanced: string;
  lite: string;
};

const BASE = '/media/hero-reels';

export const heroReels: readonly HeroReel[] = marketingReels.map((reel) => ({
  id: reel.id,
  label: `Reel para ${reel.client} producido por Altaria Lights`,
  poster: `${BASE}/${reel.id}.jpg`,
  full: `${BASE}/${reel.id}-720x1280.mp4`,
  balanced: `${BASE}/${reel.id}-360x640.mp4`,
  lite: `${BASE}/${reel.id}-320x568.mp4`,
}));

/** El que va en el HTML: el que se ve sin JS y el que fotografía el arnés. */
export const defaultHeroReel = heroReels[0];

/**
 * Uno al azar en cada carga. No se guarda cuál salió la vez anterior: eso
 * exigiría almacenar algo en el navegador sin que haga falta para el
 * servicio, y con la política de cookies actual no lo pedimos. Con
 * `?still=1` devuelve siempre el de por defecto, para capturas estables.
 */
export function pickHeroReel(): HeroReel {
  if (new URLSearchParams(window.location.search).get('still') === '1') return defaultHeroReel;
  return heroReels[Math.floor(Math.random() * heroReels.length)] ?? defaultHeroReel;
}

let current: HeroReel | null = null;

/** La elección se hace una vez por carga y la comparten todos los niveles del hero. */
export function currentHeroReel(): HeroReel {
  current ??= pickHeroReel();
  return current;
}

/**
 * hero-tier-bootstrap aparta las URLs de los medios en atributos propios
 * (`data-performance-*`, `data-performance-late-*`) hasta que decide
 * cargarlos, y entonces los restaura. Si el vídeo aún las tiene apartadas,
 * hay que cambiar la copia apartada; si no, la restauración pisaría la
 * elección con el reel por defecto.
 */
function setMedia(video: HTMLVideoElement, attribute: 'src' | 'poster', value: string): void {
  for (const held of [`data-performance-late-${attribute}`, `data-performance-${attribute}`]) {
    if (video.hasAttribute(held)) {
      video.setAttribute(held, value);
      return;
    }
  }
  if (video.getAttribute(attribute) !== value) video.setAttribute(attribute, value);
}

/** Pone el reel elegido en un <video> que todavía no ha empezado a cargar. */
export function applyHeroReel(video: HTMLVideoElement, variant: 'full' | 'balanced' | 'lite'): void {
  const reel = currentHeroReel();
  setMedia(video, 'src', reel[variant]);
  setMedia(video, 'poster', reel.poster);
  if (video.hasAttribute('aria-label')) video.setAttribute('aria-label', reel.label);
  video.closest('[data-perf-object="phone"]')?.setAttribute('aria-label', reel.label);
}
