/**
 * Datos del negocio para SEO local. ÚNICA fuente: la web (pie, contacto,
 * schema, llms.txt) los lee de aquí.
 *
 * Tienen que coincidir letra a letra con la ficha de Google Business
 * Profile (nombre, teléfono, localidad). Si cambia la base (p. ej. a
 * Quismondo, Escalona o Toledo), se cambia `base` aquí y la ficha de Google
 * el mismo día: lo que penaliza es que no coincidan, no mudarse.
 *
 * Somos negocio de zona de servicio: no publicamos dirección postal.
 */
export const business = {
  name: 'Altaria Lights',
  phone: '+34 619 132 563',
  phoneHref: 'tel:+34619132563',
  phoneE164: '+34619132563',
  email: 'altarialights@gmail.com',
  /** Perfiles reales. Van al schema (sameAs) y al pie. */
  socials: [
    { label: 'Instagram', handle: '@altaria.lights', url: 'https://www.instagram.com/altaria.lights/' },
    { label: 'TikTok', handle: '@altarialights', url: 'https://www.tiktok.com/@altarialights' },
  ],
  /**
   * Fichas en directorios y plataformas (Bing Places, Apple Business
   * Connect, Trustlocal, Sortlist, Cylex…). Solo URLs que existan de verdad:
   * van al schema `sameAs` y ayudan a Google y a las IAs a saber que
   * «Altaria Lights» es este estudio y no otra cosa. Ver docs/seo/FUERA-DE-LA-WEB.md.
   */
  profiles: [] as readonly { label: string; url: string }[],
  base: {
    locality: 'Navaluenga',
    province: 'Ávila',
    region: 'Castilla y León',
    country: 'ES',
  },
  /** Provincias en las que trabajamos en persona. */
  provinces: ['Ávila', 'Toledo'] as const,
  /**
   * Localidades que nombramos. Solo sitios donde de verdad podemos ir:
   * nada de listas de cien pueblos, que Google trata como relleno.
   */
  towns: [
    'Ávila',
    'Navaluenga',
    'El Tiemblo',
    'Arenas de San Pedro',
    'Toledo',
    'Talavera de la Reina',
    'Torrijos',
    'Escalona',
    'Quismondo',
  ] as const,
} as const;

/** «Navaluenga (Ávila)» */
export const businessBaseLabel = `${business.base.locality} (${business.base.province})`;

/** «Ávila y Toledo» */
export const businessAreaLabel = business.provinces.join(' y ');
