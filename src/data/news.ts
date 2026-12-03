/**
 * Sección «Actualidad»: etiquetas de sector y copy de la portada.
 * Las piezas viven en src/content/actualidad/*.md.
 */
export type NewsSector = 'hosteleria' | 'alojamiento' | 'comercio' | 'profesionales' | 'todos';

export const newsSectors: Record<NewsSector, string> = {
  hosteleria: 'Hostelería',
  alojamiento: 'Alojamiento y casas rurales',
  comercio: 'Comercio local',
  profesionales: 'Profesionales y servicios',
  todos: 'Todos los negocios',
};

export const newsIntro = {
  title: 'Actualidad para negocios locales: Google, normativa y redes | Altaria Lights',
  description: 'Lo que cambia para bares, restaurantes, casas rurales y comercios: Google, reseñas, normativa digital, redes sociales y ayudas. Con fuentes y qué hacer.',
  eyebrow: 'Actualidad',
  heading: 'Lo que cambia para tu negocio, explicado',
  lead: 'Novedades de Google, normativa, redes sociales y ayudas que afectan a hostelería, alojamientos rurales y comercio local. Cada noticia con su fuente y lo que te toca hacer.',
};

export const formatNewsDate = (date: Date) => date.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
