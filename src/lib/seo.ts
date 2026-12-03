import { business } from "../data/business";
import { fullName, team } from "../data/team";

export const SITE_NAME = "Altaria Lights";
export const SITE_LANGUAGE = "es-ES";
export const DEFAULT_OG_IMAGE_PATH = "/brand/optimized/altaria-og-v2.png";
export const DEFAULT_ROBOTS =
    "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

export type JsonLd = Record<string, unknown>;

export const normalizePathname = (pathname: string): string => {
    const cleanPath = pathname.split(/[?#]/, 1)[0] || "/";
    if (cleanPath === "/") return "/";
    return `/${cleanPath.replace(/^\/+|\/+$/g, "")}`;
};

export const absoluteUrl = (pathname: string, site: URL): string =>
    new URL(normalizePathname(pathname), site).href;

/**
 * Zona de servicio: provincias y localidades de src/data/business.ts.
 * Negocio sin local abierto al público, así que va como AdministrativeArea
 * y City, nunca como dirección.
 */
export const createAreaServed = (): JsonLd[] => [
    ...business.provinces.map((name) => ({
        "@type": "AdministrativeArea",
        name: `Provincia de ${name}`,
    })),
    ...business.towns.map((name) => ({ "@type": "City", name })),
];

/**
 * ProfessionalService es un LocalBusiness: es lo que permite a Google
 * relacionar la web con la ficha de Business Profile. Solo localidad y
 * provincia, sin calle: somos negocio de zona de servicio.
 */
export const createOrganizationSchema = (site: URL): JsonLd => ({
    "@type": ["Organization", "ProfessionalService"],
    "@id": new URL("/#organization", site).href,
    name: SITE_NAME,
    url: new URL("/", site).href,
    logo: {
        "@type": "ImageObject",
        url: new URL("/brand/optimized/altaria-v2-icon-512.png", site).href,
        width: 512,
        height: 512,
    },
    image: new URL(DEFAULT_OG_IMAGE_PATH, site).href,
    email: business.email,
    telephone: business.phoneE164,
    address: {
        "@type": "PostalAddress",
        addressLocality: business.base.locality,
        addressRegion: business.base.province,
        addressCountry: business.base.country,
    },
    areaServed: createAreaServed(),
    knowsLanguage: "es",
    description:
        "Estudio digital en Ávila y Toledo fundado por Martín Camarero: reels y contenido para redes, diseño web, software a medida, automatización e imagen de marca para negocios locales.",
    founder: {
        "@type": "Person",
        name: fullName(team[0]),
        jobTitle: team[0].role,
        image: new URL(`${team[0].photo}-480.webp`, site).href,
    },
    employee: team.map((member) => ({
        "@type": "Person",
        name: fullName(member),
        jobTitle: member.role,
    })),
    knowsAbout: [
        "Diseño web para negocios locales",
        "SEO local y Google Business Profile",
        "Reseñas de Google",
        "Tarjetas NFC y QR",
        "Reels y redes sociales para negocios",
        "Software a medida para hostelería",
        "Branding",
    ],
    brand: { "@type": "Brand", name: "Altaria Cards" },
    sameAs: [...business.socials.map((social) => social.url), ...business.profiles.map((profile) => profile.url)],
    contactPoint: {
        "@type": "ContactPoint",
        telephone: business.phoneE164,
        email: business.email,
        contactType: "customer service",
        availableLanguage: "es",
        areaServed: "ES",
    },
});

export const createWebsiteSchema = (site: URL): JsonLd => ({
    "@type": "WebSite",
    "@id": new URL("/#website", site).href,
    url: new URL("/", site).href,
    name: SITE_NAME,
    inLanguage: SITE_LANGUAGE,
    publisher: { "@id": new URL("/#organization", site).href },
});

export const createServiceSchema = (
    site: URL,
    pathname: string,
    name: string,
    description: string,
    serviceType: string,
): JsonLd => {
    const url = absoluteUrl(pathname, site);

    return {
        "@type": "Service",
        "@id": `${url}#service`,
        name,
        description,
        serviceType,
        url,
        provider: { "@id": new URL("/#organization", site).href },
        areaServed: createAreaServed(),
    };
};

export type FaqItem = { question: string; answer: string };

export const createFaqSchema = (site: URL, pathname: string, items: readonly FaqItem[]): JsonLd => ({
    "@type": "FAQPage",
    "@id": `${absoluteUrl(pathname, site)}#faq`,
    mainEntity: items.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
    })),
});

export const createBreadcrumbSchema = (
    site: URL,
    trail: readonly { name: string; path: string }[],
): JsonLd => ({
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Inicio", path: "/" }, ...trail].map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: crumb.name,
        item: absoluteUrl(crumb.path, site),
    })),
});
