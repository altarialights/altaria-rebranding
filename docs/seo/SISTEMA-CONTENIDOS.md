# Sistema de contenidos SEO de Altaria Lights

Este documento es el manual del agente que produce contenido cada mes y cada
semana. Lo lee él antes de escribir nada, y lo lee cualquier persona que
quiera entender por qué la web publica lo que publica.

**Objetivo:** que Google y los asistentes de IA (ChatGPT, Gemini, Claude,
Perplexity, Copilot) entiendan que Altaria Lights es el estudio digital de
referencia para negocios locales de Ávila y Toledo, y que lo recomienden.
Se consigue con contenido **útil, verificable y reciente** que responda lo
que preguntan nuestros clientes, enlazado a lo que vendemos.

---

## 1. Para quién escribimos

Dueños de negocios físicos pequeños de Ávila y Toledo, sobre todo de pueblos:

| Sector | Ejemplos | Les preocupa |
|---|---|---|
| Hostelería | bares, restaurantes, cafeterías | reseñas, carta, reservas, redes, normativa (alérgenos, facturación) |
| Alojamiento | casas rurales, hoteles pequeños, apartamentos | ocupación, reseñas, Booking/Airbnb, registro de viajeros, web propia |
| Comercio local | carnicerías, peluquerías, tiendas, pollerías | que les encuentren en Google Maps, redes, fidelizar |
| Producto | bodegas, queserías, aceite, artesanía | vender fuera, contar su historia, ferias |
| Profesionales | autónomos, despachos, centros | contacto, reputación, agenda |

No son técnicos. Tienen poco tiempo. Quieren saber **qué les cambia y qué
tienen que hacer**, no teoría.

## 2. Lo que vendemos, y adónde enlaza cada pieza

Cada pieza empuja a un servicio con el campo `service` del frontmatter.

| `service` | Página | Cuándo |
|---|---|---|
| `tarjetas` | `/tarjetas-nfc-personalizadas` y sus páginas por uso (`/contacto-vcf`, `/carta-digital`, `/casas-rurales`, `/producto`, `/club-fidelizacion`, `/qr-publicidad`) | reseñas, contacto, carta, QR |
| `web` | `/desarrollo-web` | webs, accesibilidad, reservas, carta online |
| `marketing` | `/marketing` | reels, redes, Instagram, TikTok |
| `local` | `/contacto` | Google Business, SEO local, normativa general |

Enlaza en el cuerpo, con texto natural, a **una página de servicio y a 1–2
guías** existentes. Nunca más de 5 enlaces internos por pieza.

## 3. Reglas duras (romper una invalida la pieza)

1. **Cero datos inventados.** Ni cifras, ni porcentajes, ni estudios, ni
   clientes, ni testimonios, ni resultados. Cada cifra va con un enlace a su
   fuente **en el mismo párrafo**. Si no hay dato verificable, se escribe sin
   cifras.
2. **Fuentes primarias primero**: BOE, AEAT, INE, Comisión Europea, Junta de
   Castilla y León, Junta de Comunidades de Castilla-La Mancha, diputaciones,
   Google (Search Central, ayuda de Business Profile), Meta, TikTok. Después,
   medios serios. Nunca un blog de SEO como única fuente de un hecho.
   **Abre y lee cada fuente**: fecha, cifra y alcance exactos.
3. **Tarjetas sin precio.** Las tarjetas NFC son el producto gancho: su tarifa
   no se publica en ningún sitio. Siempre «presupuesto sin compromiso por WhatsApp».
4. **Precios de webs y reels solo los oficiales**: los que figuran en
   `src/data/marketing-plans.ts` y en `src/data/guides.ts`. Nunca otros.
5. **Clientes:** solo De Zamorano (Navaluenga) y los negocios de
   `src/data/real-cards.ts`, y solo con lo que ya cuenta la web. Nada nuevo
   sobre ellos sin confirmación del equipo.
6. **Normativa y fiscalidad:** explica qué dice la fuente y cierra con
   «consulta con tu gestoría o asesoría». Nunca asesoramiento personalizado.
7. **Español de España**, tuteo, frases cortas. Sin anglicismos innecesarios.
8. **Nada de famosos ni de marcas de terceros** como reclamo.
9. **Todo el texto en HTML real** (Markdown). Nada de texto dentro de imágenes.
10. **Marca completa:** «Altaria Lights», nunca solo «Altaria» (choca con un
    Pokémon en los buscadores). La primera mención, con «estudio digital de
    Navaluenga (Ávila)» cuando venga a cuento.

## 4. Tipos de pieza

### Actualidad (`src/content/actualidad/<slug>.md`)

Una novedad real y reciente (último mes, o un plazo próximo) que afecta a
nuestros sectores, explicada con lo que tiene que hacer el negocio.

- 450–800 palabras. Mínimo técnico: 300.
- `title` ≤ 60 caracteres más « | Altaria Lights» si cabe; `description` de 140–165.
- `lead`: qué ha pasado, en dos frases.
- `takeaways`: de 2 a 5 acciones concretas, en imperativo.
- `sources`: mínimo 2, al menos 1 primaria, con fecha.
- Estructura: qué ha pasado → a quién afecta y desde cuándo → qué hacer →
  cómo te podemos ayudar (una frase, sin venta agresiva).
- `faqs`: 2–3 preguntas con respuestas de 40–60 palabras. Las IAs las citan.
- `published`: el día en que se escribe.
- Si la noticia es de otro país o de otra comunidad autónoma, solo si tiene
  efecto aquí, y se dice.

**Buenos temas:** cambios de Google Maps, Google Business Profile o de las
reseñas; normativa digital (facturación electrónica, Verifactu,
accesibilidad web, registro de viajeros, alérgenos); ayudas a la
digitalización de Castilla y León y Castilla-La Mancha; datos oficiales de
turismo rural del INE para Ávila y Toledo; cambios de Instagram y TikTok que
afectan a negocios; IA en los buscadores y cómo afecta a un negocio local.

**Malos temas:** noticias de tecnología sin efecto práctico, rumores,
lanzamientos que no llegan a España, lo que publica todo el mundo sin
ángulo local.

### Guía (`src/content/guias/<slug>.md`)

Responde **una** pregunta que hace un cliente antes de comprar. Evergreen.

- 800–1.500 palabras. Mínimo técnico: 400.
- La respuesta directa en el primer párrafo (40–60 palabras): es lo que
  citan Google y las IAs.
- H2 con forma de pregunta o de acción.
- `faqs` de 3–5 y `related` con 2–3 guías existentes.
- Ejemplos de nuestros sectores y de nuestra zona.

### Actualización de guía

Cada mes, una guía existente: revisar datos y enlaces, ampliar con
preguntas nuevas y poner `updated` con la fecha. Prioridad: las que el
validador marca como «candidata a ampliar» y las que tienen más de 6 meses.
**No** cambiar `updated` sin cambios reales.

## 5. Backlog de guías (por prioridad)

Coge la primera que no exista. Añade ideas nuevas al final cuando las veas.

1. Ideas de reels para bares y restaurantes (búsqueda local sin competencia en Ávila).
2. Cuánto cuesta una web para un negocio pequeño (con nuestro «desde 400 € + 10 €/mes»).
3. Web propia o solo redes sociales: qué necesita un negocio local.
4. Cómo responder a las reseñas negativas en Google.
5. Fotos para la ficha de Google: cuáles subir y cada cuánto.
6. Instagram o TikTok para un negocio local.
7. Web para una casa rural: qué tiene que tener para no depender solo de Booking.
8. Cuánto tarda en estar lista una web y qué necesitas preparar.
9. Mantenimiento web: qué es y por qué importa.
10. Ideas de reels para peluquerías, carnicerías y comercio local.
11. Accesibilidad web: a quién obliga y qué revisar (solo con fuentes oficiales).
12. Cómo vender tu producto (vino, aceite, queso) fuera del pueblo con una web.
13. Google Maps: por qué tu negocio no aparece y cómo arreglarlo.
14. Cómo conseguir que te recomienden ChatGPT y Google en tu zona.

## 6. El ciclo

### Mensual (día 1)

1. **Revisión técnica:** `pnpm install`, `npm run seo:check:online`,
   `npm run check` y `npm run build:isolated`. Arregla enlaces rotos y errores.
2. **Radar:** busca novedades del último mes en las fuentes del punto 3.2 y
   en: Google Search Central Blog, ayuda y novedades de Google Business
   Profile, BOE (búsquedas: «comercio», «hostelería», «facturación»,
   «accesibilidad», «turismo»), AEAT, INE (Coyuntura Turística Hotelera y
   Alojamientos de Turismo Rural), Junta de Castilla y León y JCCM (ayudas a
   comercio, hostelería, turismo y digitalización), Diputación de Ávila y de
   Toledo, Meta y TikTok para empresas.
3. **Produce:**
   - 2 o 3 piezas de actualidad con las noticias más útiles (si no hay 2
     buenas, publica 1 o ninguna: **mejor nada que relleno**);
   - 1 guía nueva del backlog;
   - 1 actualización de guía existente.
4. **Medición en IAs:** busca en la web estas consultas y anota quién
   aparece y si sale Altaria Lights. Se guarda en
   `docs/seo/registro/AAAA-MM.md`:
   - diseño web Ávila · diseño web Toledo · agencia marketing Ávila
   - tarjetas NFC reseñas Google · tarjeta NFC contacto VCF
   - reels para restaurantes Ávila · web casa rural Ávila
   - community manager Toledo · Altaria Lights Navaluenga
   - cómo conseguir reseñas en Google para mi bar
5. **Entrega:** una rama `contenido/AAAA-MM`, un commit y un pull request
   con el informe del punto 7.

### Semanal (lunes)

Solo el radar. Si hay algo **importante y con plazo** (un cambio de Google
que afecte a fichas o reseñas, una ayuda que abre convocatoria, un plazo
legal), escribe **una** pieza de actualidad y abre un pull request
`actualidad/AAAA-MM-DD`. Si no hay nada así, no hagas nada.

## 7. El pull request

Título: `Contenidos de <mes>` o `Actualidad: <tema>`.

Cuerpo:

- **Qué se publica:** lista con URL, tipo y servicio al que empuja.
- **Fuentes:** tabla de cada cifra o hecho con su URL.
- **Para revisar a mano:** cualquier afirmación que dependa del equipo
  (procesos, plazos, clientes). Si no hay, dilo.
- **Validador:** salida de `npm run seo:check:online`.
- **Medición en IAs:** resumen de la tabla del mes y cambios frente al anterior.
- **Ideas para el mes que viene.**

## 8. Lo que el agente NO toca

- Páginas de servicio, precios, páginas legales, páginas locales, páginas
  de tarjetas por uso, `business.ts`, `real-cards.ts`, diseño y componentes.
- Nuevas páginas de localidad: solo con texto propio y donde trabajamos de
  verdad, y las decide el equipo.
- Nada de crear cuentas, perfiles ni enviar mensajes a nadie.

Si cree que algo de eso necesita cambios, lo propone en el pull request.

## 9. Fuera de la web

Ver `docs/seo/FUERA-DE-LA-WEB.md`: Bing, Apple, directorios, reseñas y
menciones. Es la parte que más pesa en las recomendaciones de las IAs y la
única que no puede hacer un agente.
