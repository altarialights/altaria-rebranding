import { describe, it, expect } from 'vitest';
import { cardsWhatsAppUrl, CARDS_WHATSAPP_URL } from './cards-whatsapp';
import { buildCardsBriefMessage, type CardsBrief } from '../../data/cards-brief';

const brief: CardsBrief = {
  uses: ['resenas', 'contacto'], business: 'Bar Sol & Sombra', sector: 'Bar', locality: 'Navaluenga', reference: 'https://example.com/?a=1&b=2',
  styles: ['negro-dorado'], colors: 'negro + dorado', artwork: 'logo', idea: 'Que se vea elegante', quantity: 10, name: 'Lucía',
};

describe('Altaria Cards → WhatsApp', () => {
  it('uses the business number and keeps Unicode, links and line breaks in one text parameter', () => {
    const message = buildCardsBriefMessage(brief);
    const url = new URL(cardsWhatsAppUrl(message));
    expect(url.origin + url.pathname).toBe('https://wa.me/34619132563');
    expect(url.searchParams.get('text')).toBe(message);
    expect(url.searchParams.size).toBe(1);
    expect(message).toContain('Soy Lucía');
    expect(message).toContain('Reseñas en Google, Guardar contacto (VCF)');
    expect(message).toContain('Negro y dorado');
    expect(message).toContain('10 tarjetas');
    expect(message).not.toMatch(/undefined|false|null/);
  });

  it('never publishes a price in the message', () => {
    expect(buildCardsBriefMessage(brief)).not.toMatch(/€|\d+ ?euros/i);
    expect(buildCardsBriefMessage(brief)).toContain('presupuesto');
  });

  it('handles an empty brief without broken lines', () => {
    const message = buildCardsBriefMessage({ ...brief, uses: [], business: '', sector: '', locality: '', reference: '', styles: [], colors: '', artwork: '', idea: '', name: '', quantity: 1 });
    expect(message).toContain('Aún no lo tengo claro');
    expect(message).not.toMatch(/undefined|false|null/);
    expect(message).not.toMatch(/\n{3,}/);
  });

  it('shortens very long briefs with an explicit note', () => {
    const text = new URL(cardsWhatsAppUrl('a'.repeat(9000))).searchParams.get('text')!;
    expect(text.length).toBeLessThan(3500);
    expect(text).toContain('el resto');
    expect(new URL(CARDS_WHATSAPP_URL).pathname).toBe('/34619132563');
  });
});
