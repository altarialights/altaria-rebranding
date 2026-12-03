import { WHATSAPP_BASE_URL } from './service-interests';

export const CARDS_WHATSAPP_URL = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent('Hola, quiero contaros una idea para una tarjeta NFC de Altaria Cards.')}`;

/** WhatsApp corta los enlaces muy largos en algunos móviles: recortamos con aviso. */
export const cardsWhatsAppUrl = (message: string) => {
  const text = message.length > 3500 ? `${message.slice(0, 3400)}…\n[Os cuento el resto por aquí]` : message;
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(text)}`;
};
