/**
 * Tarjetas que Altaria ha diseñado de verdad, sacadas de CARDS/diseños.
 * Solo negocios, con el visto bueno del equipo tarjeta a tarjeta.
 *
 * Reglas:
 * - Nada de personas con teléfono, correo o cara visibles.
 * - Los cargos públicos van con nombre, datos, QR y cara censurados en la
 *   propia imagen (pixelado en public/media/altaria-cards/reales).
 * - Nada de famosos ni de marcas de terceros con derechos de imagen.
 * - Fuera, a petición: Sahas Terps / Ryoky / All Terps Matter y El Hotelito.
 */
export type RealCardUse = 'resenas' | 'carta' | 'producto' | 'comercio' | 'redes' | 'contacto';

export interface RealCard {
  slug: string;
  business: string;
  sector: string;
  use: RealCardUse;
  alt: string;
  /** Tiene datos personales tapados a propósito. */
  censored?: boolean;
}

export const realCardUses: Record<RealCardUse, string> = {
  resenas: 'Reseñas en Google',
  carta: 'Carta digital',
  producto: 'Presentar un producto',
  comercio: 'Tarjeta de comercio',
  redes: 'Redes y WhatsApp',
  contacto: 'Guardar contacto',
};

export const realCards: readonly RealCard[] = [
  { slug: 'de-zamorano-resenas', business: 'De Zamorano', sector: 'Restaurante · Navaluenga', use: 'resenas', alt: 'Tarjeta negra y dorada de De Zamorano con QR y NFC: «Escanea y valóranos en Google»' },
  { slug: 'lapelu-resenas', business: 'Lapelu', sector: 'Peluquería', use: 'resenas', alt: 'Tarjeta turquesa de la peluquería Lapelu: «¿Nos dejas una reseña?» con QR a Google' },
  { slug: 'cookie-lab-resenas', business: 'The Cookie Lab', sector: 'Pastelería', use: 'resenas', alt: 'Tarjeta de The Cookie Lab con galletas: «Déjanos tu reseña» y QR' },
  { slug: 'de-zamorano-carta', business: 'De Zamorano', sector: 'Restaurante · Navaluenga', use: 'carta', alt: 'Tarjeta de De Zamorano: «Consulta nuestra carta digital», con QR y NFC' },
  { slug: 'bar-el-cruce-carta', business: 'Bar El Cruce', sector: 'Bar', use: 'carta', alt: 'Tarjeta azul del Bar El Cruce: «Nuestra carta», escanea o acerca tu móvil' },
  { slug: 'nexus-bodegas', business: 'Nexus Bodegas', sector: 'Bodega · Toro', use: 'producto', alt: 'Tarjeta de Nexus Bodegas con racimo de uvas: «Un vino. Un lugar. Una historia.» y NFC' },
  { slug: 'nexus-bodegas-vino', business: 'Nexus Bodegas', sector: 'Bodega · Toro', use: 'producto', alt: 'Tarjeta de Nexus Bodegas con una botella entre viñedos: «Descubre más»' },
  { slug: 'de-zamorano-nfc', business: 'De Zamorano', sector: 'Restaurante · Navaluenga', use: 'producto', alt: 'Tarjeta negra con la firma dorada de De Zamorano: «Escanea o acerca tu móvil»' },
  { slug: 'carniceria-jesus', business: 'Carnicería Jesús', sector: 'Carnicería · Navaluenga', use: 'comercio', alt: 'Tarjeta de Carnicería Jesús con carne de ternera avileña: «Calidad que se nota»' },
  { slug: 'carniceria-paco', business: 'Carnicería Paco', sector: 'Carnicería · Navaluenga', use: 'comercio', alt: 'Tarjeta roja y azul de Carnicería-Salchichería Paco con un toro' },
  { slug: 'polleria-martin', business: 'Pollería Martín', sector: 'Pollería · Navaluenga', use: 'comercio', alt: 'Tarjeta de Pollería Charcutería Martín con un gallo y el puente de Navaluenga' },
  { slug: 'altaria-instagram', business: 'Altaria Cards', sector: 'Nuestra propia tarjeta', use: 'redes', alt: 'Tarjeta de Altaria Cards: «Follow us!» con el logo de Instagram' },
  { slug: 'altaria-whatsapp', business: 'Altaria Lights', sector: 'Nuestra propia tarjeta', use: 'redes', alt: 'Tarjeta azul de Altaria Lights: «¿Hablamos?» con QR a WhatsApp' },
  { slug: 'cargo-publico-contacto', business: 'Cargo público', sector: 'Administración · Ávila', use: 'contacto', censored: true, alt: 'Tarjeta institucional «Escanea para guardar contacto», con el nombre y el QR pixelados' },
  { slug: 'cargo-publico-avila', business: 'Cargo público', sector: 'Administración · Ávila', use: 'contacto', censored: true, alt: 'Tarjeta institucional con la cara, el nombre y los datos de contacto pixelados' },
  { slug: 'diputacion-toledo', business: 'Diputación de Toledo', sector: 'Administración', use: 'contacto', censored: true, alt: 'Tarjeta de la Diputación de Toledo con la cara, el nombre, los datos y el QR pixelados' },
];
