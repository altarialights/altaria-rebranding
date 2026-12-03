# Fuera de la web: lo que hace que Google y las IAs nos recomienden

Diciembre de 2026. Esto no lo puede hacer el agente: hay que crear cuentas
y verificar el negocio. Son unas **5–6 horas en total**, repartidas en
varias tardes, y es lo que más pesa en las recomendaciones de las IAs.

## Por qué importa (lo que está documentado)

- **ChatGPT y Copilot** buscan sobre todo en **Bing**. **Claude** busca en
  **Brave**. **Google AI Overviews y AI Mode** usan el índice normal de Google y,
  en búsquedas locales, la **ficha de Google Business**.
- En búsquedas como «diseño web Ávila» o «agencia marketing Toledo», lo que
  sale arriba (y lo que las IAs leen) son directorios: Trustlocal,
  proveedores.com, Sortlist, QDQ, Clutch. **Hoy no estamos en ninguno.**
- Las menciones de la marca en otras webs son la señal que más se relaciona
  con aparecer en las respuestas de IA, por encima de los enlaces.
- Las reseñas en Google pesan mucho en lo que recomienda Google AI Mode.
- «Altaria» a secas es un Pokémon: escribe **siempre «Altaria Lights»**.

Fuentes: documentación de OpenAI, Anthropic, Google y Bing; estudios de
Ahrefs y BrightLocal (2025–2026). El detalle está en el historial del
proyecto, informe del 3 de diciembre de 2026.

## Los datos que hay que copiar en todas partes

Tienen que ser **idénticos** en todos los perfiles. Salen de `src/data/business.ts`:

- **Nombre:** Altaria Lights
- **Teléfono:** +34 619 132 563
- **Email:** altarialights@gmail.com
- **Web:** https://altarialights.com
- **Zona:** Navaluenga (Ávila). Negocio de zona de servicio, sin dirección
  pública. Provincias de Ávila y Toledo.
- **Categorías:** diseño web, marketing digital, agencia de publicidad,
  desarrollo de software.

**Descripción corta (160 caracteres):**

> Altaria Lights es un estudio digital de Navaluenga (Ávila): webs, reels, SEO local, tarjetas NFC para reseñas y software para negocios de Ávila y Toledo.

**Descripción larga:**

> Altaria Lights es un estudio digital con base en Navaluenga (Ávila) que trabaja con negocios locales de las provincias de Ávila y Toledo: bares y restaurantes, casas rurales, comercios y profesionales. Hacemos webs rápidas y pensadas para el móvil, reels y contenido para redes sociales, SEO local y fichas de Google, tarjetas NFC + QR para conseguir reseñas (Altaria Cards), software a medida e imagen de marca. Nos movemos por las dos provincias para grabar y reunirnos.

## Lista, por orden

Marca cada una al terminar y **añade la URL del perfil a `profiles` en
`src/data/business.ts`**: así entra en los datos estructurados de la web
(`sameAs`) y refuerza que todos esos perfiles son el mismo negocio.

### Imprescindibles (1,5 h)

- [ ] **Bing Webmaster Tools** (bing.com/webmasters): entrar con la cuenta
  de Google e **importar desde Search Console**. Confirmar que el sitemap
  está enviado. Mirar cada mes el informe *AI Performance*, que dice cuándo
  nos cita Copilot. La web ya avisa a Bing sola de cada cambio (IndexNow).
- [ ] **Bing Places** (bingplaces.com): importar desde Google Business.
- [ ] **Apple Business Connect** (businessconnect.apple.com): para Apple
  Maps y Siri.
- [ ] **Google Business Profile**, revisar:
  - categoría principal «Diseñador de sitios web» o «Agencia de marketing»,
    y las demás como secundarias;
  - servicios con su descripción (las tarjetas **sin precio**);
  - fotos reales de trabajos, del equipo y de tarjetas;
  - una publicación al mes (puede ser un reel o una guía nueva);
  - **pedir reseña a cada cliente** al entregar. Es la señal local con más
    peso y la que mejor funciona. Usa vuestra propia tarjeta NFC de reseñas.

### Directorios que las IAs leen (3 h)

- [ ] **Trustlocal.es**: domina «diseño web Ávila» y «diseño web Toledo».
- [ ] **proveedores.com**: aparece en Toledo y en tarjetas NFC.
- [ ] **Sortlist.es**: agencias en Ávila y Toledo (perfil gratis).
- [ ] **Clutch.co** y **GoodFirms**: directorios de agencias.
- [ ] **Cylex** y **QDQ**: ficha básica gratis, para coherencia de datos.
- [ ] **Trustpilot**: muy citado cuando alguien pregunta por tarjetas NFC.
- [ ] **LinkedIn** de empresa y **Facebook**: también los leen las IAs.

### Menciones (continuo)

- [ ] **«Diseñado por Altaria Lights»** en el pie de cada web que hagáis
  (con permiso del cliente), enlazando a la web.
- [ ] **Prensa local:** Diario de Ávila, La Tribuna de Toledo, radios
  comarcales. Una nota corta cuando haya algo real que contar: las tarjetas
  de una institución, una web para un negocio conocido del valle.
- [ ] **Asociaciones:** CEOE Ávila (antes CONFAE), FEDETO en Toledo, Cámaras
  de Comercio, asociaciones de turismo rural y de hostelería de la zona.
- [ ] Cuando haya **dos o más menciones en prensa**, valorar una entrada en
  Wikidata. Antes no: la rechazarían.

## Cada mes (15 minutos)

- [ ] Leer el pull request de contenidos del agente y aprobarlo.
- [ ] Bing Webmaster Tools → AI Performance: ¿nos ha citado Copilot?
- [ ] Search Console: consultas con muchas impresiones y CTR bajo.
- [ ] ¿Cuántas reseñas nuevas hay en la ficha de Google?
