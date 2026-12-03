# Plan SEO de Altaria Lights

Diciembre de 2026. Punto de partida: Search Console, últimos 3 meses.

## Dónde estamos

- 99 clics, 2.400 impresiones, posición media 9, 15 páginas indexadas.
- **Casi todo el tráfico viene de tarjetas NFC para reseñas de Google**
  (posición 9–12, CTR casi nulo). Web, marketing, software y branding
  apenas aparecen fuera de búsquedas de marca.
- Problemas encontrados y ya corregidos el 3/12:
  - La antigua `/tarjetas-reseñas-google` (1.479 impresiones, 30 clics) daba
    404. Ahora redirige con 308 a `/tarjetas-nfc-personalizadas`.
  - `/terminos-condiciones` daba 404. Ahora redirige a `/condiciones-de-compra`.
  - Ávila y Toledo no estaban en el sitemap y Google no las conocía. Ya
    están en el sitemap y se pidió su indexación.
  - El título de la página de tarjetas no decía «reseñas de Google».

## La estrategia en una frase

Cada servicio necesita **una página que venda** y **varias guías que
respondan las preguntas previas a la compra**, enlazadas entre sí, y todo
apoyado en la ficha de Google y en reseñas reales.

## 1. Tarjetas NFC: de la posición 10 al top 3

Es donde ya tenemos tracción: más fácil subir aquí que empezar de cero.

- [x] Título y descripción orientados a «tarjetas NFC para reseñas de Google».
- [x] Galería de tarjetas reales (antes eran ejemplos inventados).
- [x] Guías: NFC o QR para reseñas, cómo conseguir reseñas, VCF y carta digital.
- [x] **Páginas por uso** (3/12), cada una con su búsqueda propia, su FAQ,
  `Product` sin precio y el brief con el uso ya marcado. Reseñas **no** tiene
  subpágina: la principal ya posiciona por ese término y competirían.
  - `/tarjetas-nfc-personalizadas/contacto-vcf`: casi nadie trabaja este término.
  - `/tarjetas-nfc-personalizadas/carta-digital`
  - `/tarjetas-nfc-personalizadas/casas-rurales`: Wi-Fi, normas, guía local y reseñas.
  - `/tarjetas-nfc-personalizadas/producto` (vino y cualquier producto).
  - `/tarjetas-nfc-personalizadas/club-fidelizacion`
  - `/tarjetas-nfc-personalizadas/qr-publicidad`
- [x] Datos estructurados `Product` **sin precio** (decisión: las tarjetas son el
  producto gancho y su tarifa no se publica) y, cuando existan, valoraciones
  reales de clientes.
- [ ] Más reseñas en la ficha de Google de Altaria: predicar con el ejemplo.

## 2. Webs: empezar por lo local y por sectores

«Diseño web» a secas es imposible contra agencias grandes. Lo ganable:

- [ ] Páginas por sector con caso real o ejemplo honesto: web para
  restaurantes (con De Zamorano), casas rurales, comercios, profesionales.
- [x] Guía: qué debe tener la web de un restaurante.
- [ ] Guías pendientes:
  - cuánto cuesta una web para un negocio pequeño (con nuestro «desde 400 €»);
  - web o solo redes sociales;
  - cuánto tarda en estar lista una web;
  - qué es el mantenimiento web y por qué importa.
- [ ] Caso De Zamorano con resultados medibles **cuando los haya**: reservas
  y búsquedas en su Search Console. Sin inventar nada.

## 3. Marketing y reels

- [x] Guía: reels para negocios locales, con precios reales.
- [ ] Guías pendientes:
  - ideas de reels por sector (bar, peluquería, carnicería, casa rural);
  - Instagram o TikTok para un negocio local;
  - cuánto cuesta un community manager.
- [ ] Una página de reels por sector cuando haya ejemplos reales que enseñar.

## 4. SEO local (Ávila y Toledo)

- [x] Páginas de Ávila y Toledo en el sitemap e indexación pedida.
- [x] Guía: ficha de Google Business.
- [ ] Más páginas locales, **solo donde trabajamos de verdad** y con texto propio:
  Navaluenga y el valle del Alberche, Ávila capital, Talavera, Toledo capital…
  Si son copias con el nombre cambiado, Google las penaliza.
- [ ] Ficha de Google Business de Altaria:
  - categoría exacta;
  - servicios con precio;
  - fotos reales;
  - una publicación al mes (reaprovechar reels);
  - pedir reseña a cada cliente de tarjetas y de webs.
- [ ] Citaciones: mismo nombre, teléfono y zona en directorios (Páginas
  Amarillas, Cylex, cámaras de comercio, asociaciones de empresarios de la
  zona). Los datos salen de `src/data/business.ts`.

## 5. Enlaces y autoridad

- [ ] Enlace «Diseñado por Altaria Lights» en el pie de cada web que hacemos
  (con permiso del cliente). Es la fuente de enlaces más natural que tenemos.
- [ ] Prensa y blogs locales: una tarjeta para un ayuntamiento o una
  asociación es noticia local.
- [ ] Colaboraciones con asociaciones de hostelería y turismo rural de Ávila
  y Toledo.

## 6. IAs (ChatGPT, Gemini, Claude, Perplexity, Copilot)

Lo documentado, en corto: ChatGPT y Copilot buscan en **Bing**, Claude en
**Brave** y Google AI Overviews usa el índice normal y la ficha de Google.
Pesan las **menciones en otras webs**, las **reseñas** y el contenido
**reciente con fuentes**. `llms.txt` casi no lo lee nadie (se mantiene, no
se invierte en él).

- [x] `robots.txt` abierto a todos los bots de búsqueda de IA.
- [x] IndexNow: cada despliegue con contenido nuevo avisa a Bing
  (`.github/workflows/indexnow.yml`).
- [x] Schema de organización con `knowsAbout`, marca Altaria Cards y `sameAs`
  que crece con cada perfil (`business.profiles`).
- [x] `llms.txt` con servicios, usos de tarjetas, guías y actualidad.
- [x] Sección **Actualidad** con fuentes obligatorias, `NewsArticle` y RSS.
- [ ] **Fuera de la web** (lo que más pesa): Bing Webmaster Tools, Bing
  Places, Apple Business Connect, directorios y reseñas. Lista y textos en
  `docs/seo/FUERA-DE-LA-WEB.md`.
- [x] Medición mensual de 10 consultas, que hace el agente (`docs/seo/registro/`).

## 7. Técnico (ya está bien, mantenerlo)

- Sitemap automático: las guías entran solas (`astro.config.mjs`).
- Las guías llevan `Article`, `FAQPage` y `BreadcrumbList`.
- Web rápida: vigilar Core Web Vitals en Search Console cada mes.
- Redirecciones permanentes en `vercel.json` cada vez que cambie una URL.
  **Nunca borrar una URL con tráfico sin redirigirla.**

## 8. Ritmo y medición

- **Automático** (ver `docs/seo/SISTEMA-CONTENIDOS.md`): cada mes, 2–3
  noticias de actualidad, una guía nueva y una guía ampliada, en un pull
  request para aprobar. Cada lunes, solo si hay algo urgente.
- Cada guía responde **una** pregunta real de cliente y enlaza a su servicio
  y a 2–3 guías relacionadas (campo `related`).
- **Revisión mensual en Search Console:**
  - consultas con muchas impresiones y CTR bajo: reescribir título y descripción;
  - páginas en posición 8–20: ampliar y enlazar más;
  - páginas no indexadas.
- Expectativa realista: el SEO tarda **3–6 meses** en notarse. Las páginas de
  tarjetas, que ya tienen tracción, deberían moverse antes.

## Cómo añadir una guía

1. Crear `src/content/guias/<slug>.md` con el frontmatter de las existentes:
   título, descripción de 170 caracteres como máximo, h1, lead, servicio,
   fecha, FAQ y relacionadas.
2. Sin datos inventados: nada de estadísticas sin fuente, clientes ni resultados.
3. `npm run check` y `npm run build`. La guía aparece en `/guias`, en el
   sitemap y en las páginas de su servicio.
