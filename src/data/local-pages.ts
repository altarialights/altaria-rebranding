import { businessBaseLabel } from './business';
import { deZamoranoSummary } from './de-zamorano';
import { formatEuros, marketingPlans } from './marketing-plans';

/**
 * Páginas locales: una por provincia, no una por pueblo y servicio.
 * Diez páginas casi iguales cambiando el nombre del pueblo son lo que
 * Google llama «páginas puerta» y las hunde. Dos páginas completas y
 * distintas, con datos reales, posicionan mejor.
 *
 * Nada de lo que hay aquí puede ser inventado: ni clientes de la zona que
 * no tengamos, ni oficinas, ni cifras.
 */
export type LocalFaq = { question: string; answer: string };

export type LocalPage = {
  slug: string;
  province: 'Ávila' | 'Toledo';
  metaTitle: string;
  metaDescription: string;
  titleLines: readonly string[];
  lead: string;
  /** Localidades donde vamos en persona. Subconjunto de business.towns. */
  towns: readonly string[];
  /** Cómo encaja el caso De Zamorano con esta provincia. */
  caseIntro: string;
  faqs: readonly LocalFaq[];
  whatsappText: string;
};

const esencial = marketingPlans.find((plan) => plan.launchPrice);
const fromPrice = formatEuros(esencial?.launchPrice ?? marketingPlans[0].price);
const reelsPriceAnswer = esencial?.launchPrice
  ? `El paquete Esencial cuesta ${fromPrice} al mes + IVA hasta el 31 de diciembre de 2026, y ${formatEuros(esencial.price)} después. El primer mes cuesta ${formatEuros(esencial.firstMonthPrice ?? esencial.launchPrice)}. Hay tres paquetes más, con todos los precios publicados en la página de reels.`
  : `Desde ${fromPrice} al mes + IVA. Todos los precios están publicados en la página de reels.`;

export const reelsFromPrice = fromPrice;

export const localPages: readonly LocalPage[] = [
  {
    slug: 'marketing-y-diseno-web-avila',
    province: 'Ávila',
    metaTitle: 'Marketing, Reels y Diseño Web en Ávila | Altaria Lights',
    metaDescription: `Estudio digital en ${businessBaseLabel}: reels para redes sociales, diseño web, software a medida y branding para negocios de la provincia de Ávila. Reels desde ${fromPrice}/mes.`,
    titleLines: ['Marketing', 'y diseño web', 'en Ávila.'],
    lead: `Hacemos los reels, la web y las herramientas de negocios de la provincia de Ávila. Estamos en ${businessBaseLabel} y vamos en persona a grabar y a reunirnos contigo.`,
    towns: ['Ávila', 'Navaluenga', 'El Tiemblo', 'Arenas de San Pedro'],
    caseIntro: `Nuestro caso en la provincia es De Zamorano, un restaurante de Navaluenga. Le hicimos ${deZamoranoSummary}.`,
    faqs: [
      {
        question: '¿Tenéis oficina en Ávila?',
        answer: `No tenemos un local abierto al público. Trabajamos desde ${businessBaseLabel} y vamos nosotros a tu negocio; las reuniones pueden ser en persona o por videollamada.`,
      },
      { question: '¿Cuánto cuesta un paquete de reels?', answer: reelsPriceAnswer },
      {
        question: '¿Hacéis páginas web para negocios de Ávila?',
        answer: 'Sí. Diseñamos y programamos webs rápidas, pensadas para el móvil y preparadas para aparecer cuando alguien busca lo que haces en tu zona. El precio depende de lo que necesites: cuéntanoslo y te pasamos presupuesto.',
      },
      {
        question: '¿Tengo que grabar yo los vídeos?',
        answer: 'No siempre. Te decimos qué grabar con el móvil y cómo, y con eso montamos el reel. Si no puedes, lo animamos a partir de tus fotos o con ilustración. Y si estás cerca, podemos ir a grabar.',
      },
    ],
    whatsappText: 'Hola, tengo un negocio en la provincia de Ávila y me gustaría hablar con vosotros.',
  },
  {
    slug: 'marketing-y-diseno-web-toledo',
    province: 'Toledo',
    metaTitle: 'Marketing, Reels y Diseño Web en Toledo | Altaria Lights',
    metaDescription: `Reels para redes sociales, diseño web, software a medida y branding para negocios de Toledo, Talavera, Torrijos, Escalona y Quismondo. Reels desde ${fromPrice}/mes.`,
    titleLines: ['Marketing', 'y diseño web', 'en Toledo.'],
    lead: 'Hacemos los reels, la web y las herramientas de negocios de la provincia de Toledo. Nos movemos por la provincia para grabar y para reunirnos contigo en tu negocio.',
    towns: ['Toledo', 'Talavera de la Reina', 'Torrijos', 'Escalona', 'Quismondo'],
    caseIntro: `Nuestro caso publicado más cercano es De Zamorano, un restaurante de Navaluenga (Ávila), en el valle del Alberche. Le hicimos ${deZamoranoSummary}.`,
    faqs: [
      {
        question: '¿Trabajáis en Talavera, Torrijos o Escalona?',
        answer: 'Sí. Trabajamos con negocios de toda la provincia de Toledo y vamos en persona a grabar y a reunirnos. Si te viene mejor, también por videollamada.',
      },
      { question: '¿Qué precio tienen los reels?', answer: reelsPriceAnswer },
      {
        question: '¿Podéis hacer la web y también las redes?',
        answer: 'Sí, y es lo que mejor funciona: el contenido lleva gente a la web, y la web la convierte en reservas, llamadas o pedidos. Lo puedes contratar todo junto o por partes.',
      },
      {
        question: '¿Hay permanencia?',
        answer: 'En los paquetes de reels, 3 meses, porque las redes necesitan constancia para dar resultados. Las webs y el software se presupuestan por proyecto.',
      },
    ],
    whatsappText: 'Hola, tengo un negocio en la provincia de Toledo y me gustaría hablar con vosotros.',
  },
];

export const localServices = [
  { title: 'Reels y redes sociales', detail: `Hacemos, publicamos y medimos tu contenido cada mes. Desde ${fromPrice}/mes + IVA.`, href: '/marketing', icon: 'video' },
  { title: 'Diseño web', detail: 'Webs rápidas, pensadas para el móvil y para que te encuentren en tu zona.', href: '/desarrollo-web', icon: 'web' },
  { title: 'Software a medida', detail: 'Reservas, pedidos, avisos y tareas repetidas, automatizados.', href: '/software', icon: 'code' },
  { title: 'Branding', detail: 'Logotipo, colores y tipografías para que tu negocio se reconozca.', href: '/branding', icon: 'brand' },
] as const;

export const localReasons = [
  { title: 'Vamos en persona', detail: 'Grabamos en tu negocio y nos reunimos contigo. Sin oficinas lejanas ni intermediarios.' },
  { title: 'Hablas con quien lo hace', detail: 'Un equipo pequeño en el que cada uno lleva su parte, y tienes su WhatsApp.' },
  { title: 'Todo en un mismo equipo', detail: 'Contenido, web y software los hacemos nosotros. No tienes que coordinar a tres proveedores distintos.' },
] as const;
