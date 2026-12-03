import type { RealCardUse } from './real-cards';

/**
 * Páginas por uso de Altaria Cards: /tarjetas-nfc-personalizadas/<slug>.
 * Cada una responde a una búsqueda propia y lleva su texto propio: si fuesen
 * la misma página con el nombre cambiado, Google las trataría como relleno.
 *
 * Reseñas NO tiene subpágina a propósito: la página principal ya posiciona
 * por «tarjetas NFC reseñas Google» y una segunda le haría competencia.
 *
 * Reglas: sin precios (las tarjetas son el producto gancho), sin cifras sin
 * fuente y sin clientes inventados. Las tarjetas que se enseñan son las
 * reales de src/data/real-cards.ts.
 */
export interface CardUsePage {
  slug: string;
  /** id del uso en el brief (src/data/cards-brief.ts), para dejarlo marcado. */
  briefUse: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  lead: string;
  icon: string;
  /** Qué pasa cuando alguien acerca el móvil. */
  how: string[];
  /** Ideas concretas de uso. */
  ideas: { title: string; text: string }[];
  /** Consejos honestos: lo que hay que saber antes de pedirla. */
  tips: string[];
  faqs: { q: string; a: string }[];
  realUses: RealCardUse[];
  relatedGuides: string[];
}

export const cardUsePages: readonly CardUsePage[] = [
  {
    slug: 'contacto-vcf',
    briefUse: 'contacto',
    title: 'Tarjeta de visita NFC con contacto VCF | Altaria Cards',
    description: 'Tarjeta de visita NFC + QR que guarda tu contacto en la agenda del móvil con un toque: nombre, teléfono, email, web y redes. Diseñada y configurada por nosotros.',
    eyebrow: 'Tarjeta de contacto',
    h1: 'Tarjeta de visita NFC que guarda tu contacto en un toque',
    lead: 'Acercan el móvil y tu ficha completa aparece lista para guardar: nombre, empresa, teléfono, email, web y redes. Sin teclear nada y sin tarjetas de papel que acaban en un cajón.',
    icon: 'contact',
    how: [
      'La tarjeta abre un archivo de contacto (VCF, el formato estándar de las agendas) con tus datos.',
      'En iPhone se abre directamente la pantalla de «Crear contacto». En Android depende del modelo y del navegador: a veces descarga el archivo y hay que tocarlo para abrirlo.',
      'Si alguien no tiene el NFC activado, el QR de la misma tarjeta hace lo mismo con la cámara.',
    ],
    ideas: [
      { title: 'Ferias y reuniones', text: 'Das la tarjeta, la acercan al móvil y ya te tienen guardado antes de que acabe la conversación.' },
      { title: 'Comerciales y equipos', text: 'Una tarjeta por persona con su ficha, todas con el mismo diseño de empresa.' },
      { title: 'Cargos e instituciones', text: 'Hemos hecho tarjetas de contacto para administración pública. Abajo las ves, con los datos personales tapados.' },
    ],
    tips: [
      'Mete solo datos que no cambien a menudo: la tarjeta pasa de mano en mano.',
      'Si cambias de teléfono o de email, avísanos: la configuramos de nuevo.',
      'Una foto en la ficha ayuda a que te reconozcan en la agenda.',
    ],
    faqs: [
      { q: '¿Funciona en todos los móviles?', a: 'El QR funciona con cualquier móvil con cámara. El NFC lo leen los iPhone recientes y la mayoría de Android con el NFC activado. En Android, según el modelo, el contacto se abre directamente o se descarga como archivo para abrirlo.' },
      { q: '¿Qué datos puedo poner?', a: 'Nombre, empresa, cargo, teléfonos, email, web, dirección, redes sociales y una foto. Tú decides cuáles.' },
      { q: '¿Y si cambian mis datos?', a: 'Nos lo dices por WhatsApp y te ayudamos a actualizar la ficha.' },
    ],
    realUses: ['contacto'],
    relatedGuides: ['tarjeta-contacto-vcf'],
  },
  {
    slug: 'carta-digital',
    briefUse: 'carta',
    title: 'Tarjeta NFC + QR para la carta digital del restaurante | Altaria Cards',
    description: 'Tarjetas NFC + QR para mesas y barra que abren la carta digital de tu bar o restaurante. Diseñadas con tu imagen y configuradas con tu carta.',
    eyebrow: 'Carta digital',
    h1: 'La carta de tu restaurante, a un toque desde la mesa',
    lead: 'Una tarjeta en cada mesa o en la barra que abre tu carta en el móvil del cliente. Con tu diseño, más cuidada que un QR pegado y sin reimprimir cada vez que cambia un plato.',
    icon: 'menu',
    how: [
      'La tarjeta abre el enlace de tu carta: tu web, una página de carta o el sistema que ya uses.',
      'Si cambias platos o precios en la carta, la tarjeta sigue sirviendo: el enlace es el mismo.',
      'NFC para quien acerca el móvil y QR para quien prefiere la cámara, en la misma tarjeta.',
    ],
    ideas: [
      { title: 'En cada mesa', text: 'En un soporte o junto al servilletero, para que nadie tenga que pedir la carta.' },
      { title: 'En la barra y la terraza', text: 'Donde no llegan las cartas de papel o se las lleva el viento.' },
      { title: 'Carta y reseña juntas', text: 'Una cara para la carta y otra para valorar en Google al pedir la cuenta.' },
    ],
    tips: [
      'La carta debe estar en texto y adaptada al móvil, no en una foto o un PDF: se lee mejor y Google la entiende.',
      'Si no tienes carta digital, te la hacemos dentro de tu web.',
      'Ten siempre alguna carta impresa para quien la pida.',
    ],
    faqs: [
      { q: '¿Necesito tener ya una carta digital?', a: 'No. Si ya la tienes, la tarjeta apunta a ella. Si no, te la preparamos en tu web y la tarjeta abre esa página.' },
      { q: '¿Qué pasa si cambio la carta?', a: 'Nada: la tarjeta abre siempre el mismo enlace, así que verán la carta actualizada.' },
    ],
    realUses: ['carta'],
    relatedGuides: ['carta-digital-qr-nfc-restaurante', 'que-debe-tener-web-restaurante'],
  },
  {
    slug: 'casas-rurales',
    briefUse: 'otra',
    title: 'Tarjetas NFC para casas rurales y alojamientos | Altaria Cards',
    description: 'Tarjetas NFC + QR para casas rurales: wifi, normas de la casa, guía de la zona, contacto y reseña al irse, todo a un toque desde el móvil del huésped.',
    eyebrow: 'Casas rurales y alojamientos',
    h1: 'Tarjetas NFC para casas rurales: la guía de la casa en el móvil',
    lead: 'Wifi, normas, cómo funciona la chimenea, dónde comer en el pueblo y tu teléfono, en una tarjeta que el huésped acerca al móvil al llegar. Y al irse, la reseña.',
    icon: 'pin',
    how: [
      'La tarjeta abre una página con todo lo que el huésped pregunta: wifi, normas, horarios, aparcamiento y emergencias.',
      'Puedes añadir tu guía de la zona: restaurantes, rutas, piscinas naturales, fiestas.',
      'Otra tarjeta, junto a la puerta, lleva a dejar la reseña en Google o en la plataforma que uses.',
    ],
    ideas: [
      { title: 'Bienvenida', text: 'En la entrada o en la mesa del salón, con el wifi y lo básico.' },
      { title: 'Guía de la zona', text: 'Lo que recomendarías tú: así el huésped come en el pueblo y vuelve.' },
      { title: 'Reseña al despedirse', text: 'El momento en que más contento está el huésped es al final de la estancia.' },
    ],
    tips: [
      'Si aún no tienes esa página de bienvenida, te la hacemos: es corta y se actualiza en un minuto.',
      'No pongas la contraseña del wifi impresa en la tarjeta: si la cambias, la tarjeta sigue valiendo.',
      'Pide la reseña en persona además de dejar la tarjeta: funciona mucho mejor.',
    ],
    faqs: [
      { q: '¿Necesito una web?', a: 'No hace falta una web completa: basta una página sencilla de bienvenida, que podemos prepararte. Si ya tienes web, la ponemos dentro.' },
      { q: '¿Sirve para Booking o Airbnb?', a: 'La tarjeta puede llevar al enlace de reseñas que prefieras: Google, Booking o Airbnb.' },
      { q: '¿Y si cambio el wifi o las normas?', a: 'Cambias la página y la tarjeta sigue igual, porque abre siempre el mismo enlace.' },
    ],
    realUses: [],
    relatedGuides: ['como-conseguir-resenas-google', 'ficha-google-business-negocio-local'],
  },
  {
    slug: 'producto',
    briefUse: 'producto',
    title: 'Tarjeta NFC para presentar tu producto: vino, aceite, artesanía | Altaria Cards',
    description: 'Tarjetas NFC + QR que cuentan la historia de tu producto: ficha del vino, maridajes, origen, vídeo o tienda online. Para bodegas, almazaras y productores.',
    eyebrow: 'Producto',
    h1: 'Tarjetas NFC para presentar tu producto: vino, aceite o artesanía',
    lead: 'Una tarjeta junto a la botella, en la caja o en el mostrador que cuenta lo que la etiqueta no cabe: la historia, la ficha de cata, el origen o dónde volver a comprarlo.',
    icon: 'wine',
    how: [
      'La tarjeta abre la página de tu producto: ficha técnica, vídeo, historia de la casa o tienda online.',
      'Va con el producto: en la caja de regalo, colgada del cuello de la botella o en el expositor.',
      'Puedes tener una tarjeta por producto o una sola que abra todo tu catálogo.',
    ],
    ideas: [
      { title: 'Bodegas', text: 'Ficha de cata, maridajes y la historia del viñedo. Lo hemos hecho para Nexus Bodegas: abajo lo ves.' },
      { title: 'Ferias y degustaciones', text: 'Quien prueba se lleva la tarjeta y puede comprarte después.' },
      { title: 'Tiendas y restaurantes que te venden', text: 'Tu producto se explica solo aunque tú no estés.' },
    ],
    tips: [
      'Lo que abre la tarjeta tiene que verse bien en el móvil: si no tienes esa página, la hacemos.',
      'Piensa qué quieres que haga quien la escanea: comprar, conocerte o seguirte.',
    ],
    faqs: [
      { q: '¿Puede llevar a mi tienda online?', a: 'Sí. La tarjeta abre el enlace que quieras: tienda, ficha del producto, vídeo o redes.' },
      { q: '¿Una tarjeta por producto?', a: 'Como prefieras: una por referencia o una común para todo el catálogo.' },
    ],
    realUses: ['producto'],
    relatedGuides: ['tarjeta-nfc-o-qr-resenas-google'],
  },
  {
    slug: 'club-fidelizacion',
    briefUse: 'fidelizacion',
    title: 'Tarjeta NFC para club de fidelización de clientes | Altaria Cards',
    description: 'Tarjetas NFC + QR para el club de fidelización de tu bar, restaurante o comercio: alta en el club, ventajas y vuelta del cliente, con tu diseño.',
    eyebrow: 'Club de fidelización',
    h1: 'Tarjetas NFC para el club de fidelización de tu negocio',
    lead: 'Que el cliente que ya te conoce vuelva. Una tarjeta para darse de alta en tu club, ver sus ventajas y enterarse de lo que preparas, sin apps que nadie descarga.',
    icon: 'gift',
    how: [
      'La tarjeta lleva al alta del club o a la página de ventajas de tu negocio.',
      'El club en sí puede ser algo sencillo o un sistema a medida: eso lo definimos contigo.',
      'Se entrega en mano, con la cuenta o en la bolsa de la compra.',
    ],
    ideas: [
      { title: 'Restaurantes', text: 'Ventajas para clientes habituales y aviso de jornadas especiales. Lo montamos para De Zamorano, en Navaluenga.' },
      { title: 'Comercio local', text: 'Descuentos para quien repite, sin cartones de sellos que se pierden.' },
      { title: 'Peluquerías y centros', text: 'Recordatorio de la próxima cita y ventajas por traer a alguien.' },
    ],
    tips: [
      'Una ventaja clara y fácil de entender funciona mejor que un reglamento.',
      'Si guardas datos de clientes, hay que cumplir la protección de datos: lo tenemos en cuenta al montarlo.',
    ],
    faqs: [
      { q: '¿Necesito una aplicación?', a: 'No. El cliente usa la cámara o el NFC del móvil y llega a una página web.' },
      { q: '¿Quién gestiona el club?', a: 'Tú, con una herramienta sencilla. Si necesitas algo a medida, lo desarrollamos.' },
    ],
    realUses: [],
    relatedGuides: ['como-conseguir-resenas-google'],
  },
  {
    slug: 'qr-publicidad',
    briefUse: 'publicidad',
    title: 'QR y NFC para publicidad: carteles, flyers y escaparates | Altaria Cards',
    description: 'Tarjetas y piezas con NFC + QR para tu publicidad: carteles, flyers, escaparates y eventos que llevan a tu web, WhatsApp, reservas o redes.',
    eyebrow: 'Publicidad',
    h1: 'QR y NFC para tu publicidad: que el cartel lleve a algún sitio',
    lead: 'Un cartel o un flyer se mira unos segundos. Con un QR bien puesto y una tarjeta NFC en el mostrador, quien se interesa llega a tu WhatsApp, tus reservas o tu web en ese momento.',
    icon: 'megaphone',
    how: [
      'Diseñamos la pieza con el QR integrado y, si va en mano, con NFC.',
      'El QR lleva a lo que quieras que hagan: reservar, escribirte, ver la oferta o seguirte.',
      'Usamos enlaces que no caducan, a diferencia de muchos generadores gratuitos.',
    ],
    ideas: [
      { title: 'Escaparates', text: 'Para quien pasa con la tienda cerrada: que pueda ver el catálogo o escribirte.' },
      { title: 'Fiestas y eventos', text: 'Programa, ubicación y entradas en un QR, en el cartel y en tarjetas para repartir.' },
      { title: 'Comercios del pueblo', text: 'Hemos hecho tarjetas para carnicerías y pollerías de Navaluenga: abajo las ves.' },
    ],
    tips: [
      'Di junto al QR qué va a pasar al escanearlo: «Reserva aquí» funciona mejor que un QR mudo.',
      'Tamaño mínimo razonable y buen contraste: un QR que no se lee es publicidad perdida.',
      'Comprueba el enlace antes de imprimir: después ya no se puede cambiar el QR.',
    ],
    faqs: [
      { q: '¿El QR caduca?', a: 'Los que hacemos nosotros apuntan directamente a tu enlace y no caducan. Muchos generadores gratuitos sí lo hacen o meten publicidad.' },
      { q: '¿Hacéis también el diseño del cartel?', a: 'Sí, el diseño de la pieza y el QR van juntos.' },
    ],
    realUses: ['comercio', 'redes'],
    relatedGuides: ['tarjeta-nfc-o-qr-resenas-google'],
  },
];
