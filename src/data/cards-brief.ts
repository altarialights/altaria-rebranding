/**
 * Brief de Altaria Cards: el cliente cuenta su idea en cuatro pasos y
 * todo acaba en un WhatsApp ya redactado. No hay pago online ni se guarda
 * nada en nuestro servidor: los datos solo salen si el cliente pulsa enviar.
 */
export interface BriefOption { id: string; label: string; icon: string; hint?: string }

export const briefUses: readonly BriefOption[] = [
  { id: 'resenas', label: 'Reseñas en Google', icon: 'star', hint: 'Abre directamente la ventana de valorar' },
  { id: 'contacto', label: 'Guardar contacto (VCF)', icon: 'contact', hint: 'Tu ficha completa en su agenda' },
  { id: 'carta', label: 'Carta digital', icon: 'menu', hint: 'Para mesas, barra o recepción' },
  { id: 'whatsapp', label: 'WhatsApp', icon: 'chat', hint: 'Que te escriban con un toque' },
  { id: 'redes', label: 'Redes sociales', icon: 'users', hint: 'Instagram, TikTok…' },
  { id: 'reservas', label: 'Reservas', icon: 'calendar', hint: 'Tu agenda o sistema de citas' },
  { id: 'producto', label: 'Presentar un producto', icon: 'wine', hint: 'Vino, aceite, artesanía…' },
  { id: 'fidelizacion', label: 'Club de fidelización', icon: 'gift', hint: 'Que vuelvan y lo cuenten' },
  { id: 'publicidad', label: 'QR para publicidad', icon: 'megaphone', hint: 'Carteles, flyers, escaparate' },
  { id: 'web', label: 'Mi web', icon: 'globe' },
  { id: 'otra', label: 'Otra idea', icon: 'sparkle' },
];

export const briefStyles: readonly BriefOption[] = [
  { id: 'elegante', label: 'Elegante', icon: 'sparkle' },
  { id: 'minimalista', label: 'Minimalista', icon: 'card' },
  { id: 'negro-dorado', label: 'Negro y dorado', icon: 'star' },
  { id: 'natural', label: 'Natural o rústico', icon: 'pin' },
  { id: 'moderno', label: 'Moderno', icon: 'trend' },
  { id: 'colorido', label: 'Colorido y divertido', icon: 'palette' },
  { id: 'clasico', label: 'Clásico', icon: 'shield' },
  { id: 'sorprendeme', label: 'Sorprendedme', icon: 'eye' },
];

export const briefArtwork = [
  { id: 'nada', label: 'Empezamos de cero', hint: 'Lo diseñamos nosotros', custom: true },
  { id: 'logo', label: 'Tengo logo', hint: 'Diseñamos la tarjeta con él', custom: true },
  { id: 'diseno', label: 'Tengo el diseño listo', hint: 'Solo hay que imprimir', custom: false },
] as const;

export const briefQuantities = [1, 2, 5, 10, 20, 50, 100] as const;

export const briefSteps = [
  { id: 'uso', title: '¿Qué quieres que haga tu tarjeta?', intro: 'Elige una o varias. Una misma tarjeta puede llevar a una página con todo.' },
  { id: 'negocio', title: 'Háblanos de tu negocio', intro: 'Con esto ya nos hacemos una idea de por dónde tirar.' },
  { id: 'estetica', title: '¿Cómo te imaginas la tarjeta?', intro: 'Tu estilo, tus colores y lo que ya tengas. Si no lo tienes claro, te proponemos nosotros.' },
  { id: 'cantidad', title: '¿Cuántas necesitas?', intro: 'Aproximado vale. Con esto y lo anterior te preparamos el presupuesto.' },
] as const;

export interface CardsBrief {
  uses: string[];
  business: string;
  sector: string;
  locality: string;
  reference: string;
  styles: string[];
  colors: string;
  artwork: string;
  idea: string;
  quantity: number;
  name: string;
}

const label = (options: readonly BriefOption[], ids: string[]) => ids.map((id) => options.find((option) => option.id === id)?.label ?? id).join(', ');

/** El WhatsApp que se envía. Ordenado como lo leeríamos nosotros. */
export const buildCardsBriefMessage = (brief: CardsBrief): string => {
  const artwork = briefArtwork.find((option) => option.id === brief.artwork);
  return [
    `¡Hola! Soy ${brief.name || '…'} y quiero tarjetas NFC + QR de Altaria Cards.`,
    '',
    '*Para qué las quiero*',
    brief.uses.length ? label(briefUses, brief.uses) : 'Aún no lo tengo claro',
    '',
    '*Mi negocio*',
    [brief.business, brief.sector].filter(Boolean).join(' · ') || 'Por contar',
    brief.locality ? `En ${brief.locality}` : undefined,
    brief.reference ? `Web o redes: ${brief.reference}` : undefined,
    '',
    '*Estética*',
    brief.styles.length ? `Estilo: ${label(briefStyles, brief.styles)}` : 'Estilo: abierto a propuestas',
    brief.colors ? `Colores: ${brief.colors}` : undefined,
    artwork ? `Diseño: ${artwork.label.toLowerCase()}` : undefined,
    brief.idea ? `Mi idea: ${brief.idea}` : undefined,
    '',
    '*Cantidad*',
    `${brief.quantity} ${brief.quantity === 1 ? 'tarjeta' : 'tarjetas'}`,
    '',
    '¿Me pasáis presupuesto?',
  ].filter((line): line is string => line !== undefined).join('\n').replace(/\n{3,}/g, '\n\n');
};
