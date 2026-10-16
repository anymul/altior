// Search, social and AI-crawler metadata for every route.
// Used twice: at build time (prerender script writes it into each page's HTML head)
// and in the browser (applySeo keeps the head in sync during client-side navigation).
import { ALL_ROBOTS, HOME_FAQ, AMR_FAQ } from '../data/robots.js';

export const SITE_URL = 'https://thealtiorstudio.com';
export const SITE_NAME = 'Altior Studios';
export const OG_IMAGE = `${SITE_URL}/og-image.png`;
export const OG_IMAGE_ALT = 'Altior Studios service robot standing in an arch, with the line "Robots that carry the load".';
const LINKEDIN = 'https://www.linkedin.com/company/thealtiorstudios';
const EMAIL = 'contact@thealtiorstudio.com';

export const ROUTES = [
    {
        path: '/',
        name: 'Home',
        title: 'Altior Studios | Service Robots for Hotels and Restaurants',
        description: 'Steward and Bellman service robots that carry food, drinks and luggage in Indian hotels and restaurants. Typical payback in 9–11 months. Book a free demo.',
        priority: '1.0',
        preload: '/steward-ultra-md.webp',
        faq: HOME_FAQ,
    },
    {
        path: '/about',
        name: 'About us',
        title: 'About Altior Studios | What We Stand For',
        description: 'Altior Studios builds robots to take over physical work so people can focus on creation. Meet co-founders Malhar Karade (CEO) and Anmol Kumar (CDO).',
        priority: '0.8',
        type: 'AboutPage',
    },
    {
        path: '/amr',
        name: 'Robots',
        title: 'Steward and Bellman Service Robots | Altior Studios',
        description: 'Compare five service robots: Steward Mini, Core and Ultra for food and room service, Bellman Prime and Elite for luggage. Capacity, battery and features. Request a quote.',
        priority: '0.9',
        products: true,
        faq: AMR_FAQ,
    },
    {
        path: '/vision-mission',
        name: 'Vision and mission',
        title: 'Vision and Mission | Altior Studios',
        description: 'Altior Studios builds robotics infrastructure that takes heavy lifting off people. Our purpose, our principles and a roadmap from our first AMR in 2026 onwards.',
        priority: '0.6',
        type: 'AboutPage',
    },
    {
        path: '/ethics',
        name: 'Safety and ethics',
        title: 'Safety and Ethics | Altior Studios',
        description: 'Ethics and safety at Altior Studios: robots that never harm a person, obey verified operators, and look after themselves, plus our moral imperatives.',
        priority: '0.6',
    },
    {
        path: '/customers',
        name: 'Customers',
        title: 'Who Our Robots Are Built For | Altior Studios',
        description: 'Altior service robots are built for hotels, restaurants and banquet halls, resorts and convention centers. Become one of our first customers and book a demo.',
        priority: '0.6',
    },
    {
        path: '/updates',
        name: 'Awards and recognition',
        title: 'Awards and Recognition | Altior Studios',
        description: 'Altior Studios is backed by the NIDHI PRAYAS Grant, took part in the Bharat Innovates bootcamp at IIT Bombay, and is a member of NVIDIA Inception.',
        priority: '0.6',
    },
    {
        path: '/careers',
        name: 'Careers',
        title: 'Careers | Altior Studios',
        description: 'Build robots, build the future. Altior Studios is looking for top-grade talent with a hunger for challenge, across disciplines, working on real robot deployments.',
        priority: '0.5',
    },
    {
        path: '/contact',
        name: 'Contact',
        title: 'Contact Altior Studios | Book a Demo',
        description: 'Talk to the Altior Studios team in Gandhinagar, India. Email contact@thealtiorstudio.com to plan robots for your hotel, restaurant or facility.',
        priority: '0.7',
        type: 'ContactPage',
    },
    {
        path: '/coming-soon',
        name: 'Coming soon',
        title: 'Coming Soon | Altior Studios',
        description: 'This page is on its way.',
        noindex: true,
    },
];

const NOT_FOUND = {
    path: '/404',
    name: 'Page not found',
    title: 'Page Not Found | Altior Studios',
    description: 'We could not find that page.',
    noindex: true,
};

export function normalizePath(path) {
    const clean = (path || '/').split(/[?#]/)[0].replace(/\/+$/, '');
    return clean === '' ? '/' : clean;
}

export function getRoute(path) {
    const p = normalizePath(path);
    return ROUTES.find((r) => r.path === p) || null;
}

const abs = (p) => (p.startsWith('http') ? p : `${SITE_URL}${p}`);

const organization = {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: 'Altior Sapiens Studio',
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/favicon-512.png`,
    description: 'Altior Studios builds autonomous service robots for hotels and restaurants, so staff can focus on guests.',
    email: EMAIL,
    foundingDate: '2026',
    areaServed: { '@type': 'Country', name: 'India' },
    sameAs: [LINKEDIN],
    founder: [
        { '@type': 'Person', name: 'Malhar Karade', jobTitle: 'Co-founder and CEO' },
        { '@type': 'Person', name: 'Anmol Kumar', jobTitle: 'Co-founder and CDO' },
    ],
    address: {
        '@type': 'PostalAddress',
        streetAddress: '302, IIEC IIT Gandhinagar, Research Park, IIT Gandhinagar',
        addressLocality: 'Gandhinagar',
        addressRegion: 'Gujarat',
        addressCountry: 'IN',
    },
    contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: EMAIL,
        areaServed: 'IN',
        availableLanguage: ['en', 'hi'],
    },
};

const website = {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    inLanguage: 'en-IN',
    publisher: { '@id': `${SITE_URL}/#organization` },
};

function productList() {
    return {
        '@type': 'ItemList',
        name: 'Altior service robots',
        itemListElement: ALL_ROBOTS.map((r, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            item: {
                '@type': 'Product',
                name: r.fullName,
                description: `${r.fullName}: ${r.tagline}. Carries ${r.specs[0].value}, battery ${r.specs[1].value}.`,
                image: abs(r.img),
                category: 'Service robot',
                brand: { '@type': 'Brand', name: SITE_NAME },
                manufacturer: { '@id': `${SITE_URL}/#organization` },
            },
        })),
    };
}

export function getMeta(path) {
    const route = getRoute(path) || NOT_FOUND;
    const url = route === NOT_FOUND ? `${SITE_URL}/` : `${SITE_URL}${route.path === '/' ? '/' : route.path}`;
    const graph = [organization, website];

    if (route !== NOT_FOUND) {
        graph.push({
            '@type': route.type || 'WebPage',
            '@id': `${url}#webpage`,
            url,
            name: route.title,
            description: route.description,
            inLanguage: 'en-IN',
            isPartOf: { '@id': `${SITE_URL}/#website` },
            about: { '@id': `${SITE_URL}/#organization` },
        });
        if (route.path !== '/') {
            graph.push({
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                    { '@type': 'ListItem', position: 2, name: route.name, item: url },
                ],
            });
        }
        if (route.products) graph.push(productList());
        if (route.faq) {
            graph.push({
                '@type': 'FAQPage',
                mainEntity: route.faq.map((f) => ({
                    '@type': 'Question',
                    name: f.q,
                    acceptedAnswer: { '@type': 'Answer', text: f.a },
                })),
            });
        }
    }

    return {
        title: route.title,
        description: route.description,
        canonical: url,
        robots: route.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1',
        preload: route.preload || null,
        jsonLd: { '@context': 'https://schema.org', '@graph': graph },
    };
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Head markup for the prerender script. Sits between the seo:start / seo:end markers in index.html.
export function headMarkup(path) {
    const m = getMeta(path);
    const json = JSON.stringify(m.jsonLd).replace(/</g, '\\u003c');
    return [
        `<title>${esc(m.title)}</title>`,
        `<meta name="description" content="${esc(m.description)}" />`,
        `<meta name="robots" content="${m.robots}" />`,
        `<link rel="canonical" href="${m.canonical}" />`,
        `<meta property="og:type" content="website" />`,
        `<meta property="og:site_name" content="${SITE_NAME}" />`,
        `<meta property="og:locale" content="en_IN" />`,
        `<meta property="og:url" content="${m.canonical}" />`,
        `<meta property="og:title" content="${esc(m.title)}" />`,
        `<meta property="og:description" content="${esc(m.description)}" />`,
        `<meta property="og:image" content="${OG_IMAGE}" />`,
        `<meta property="og:image:width" content="1200" />`,
        `<meta property="og:image:height" content="630" />`,
        `<meta property="og:image:alt" content="${esc(OG_IMAGE_ALT)}" />`,
        `<meta name="twitter:card" content="summary_large_image" />`,
        `<meta name="twitter:title" content="${esc(m.title)}" />`,
        `<meta name="twitter:description" content="${esc(m.description)}" />`,
        `<meta name="twitter:image" content="${OG_IMAGE}" />`,
        `<meta name="twitter:image:alt" content="${esc(OG_IMAGE_ALT)}" />`,
        m.preload ? `<link rel="preload" as="image" href="${m.preload}" fetchpriority="high" />` : '',
        `<script type="application/ld+json" id="ld-json">${json}</script>`,
    ].filter(Boolean).join('\n    ');
}

export function sitemapXml(lastmod) {
    const urls = ROUTES.filter((r) => !r.noindex)
        .map((r) => `  <url>\n    <loc>${SITE_URL}${r.path === '/' ? '/' : r.path}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <priority>${r.priority || '0.5'}</priority>\n  </url>`)
        .join('\n');
    return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

// Browser only: keep the head in sync when the route changes without a page load.
export function applySeo(path) {
    if (typeof document === 'undefined') return;
    const m = getMeta(path);
    const set = (selector, create, attr, value) => {
        let el = document.head.querySelector(selector);
        if (!el) { el = create(); document.head.appendChild(el); }
        el.setAttribute(attr, value);
    };
    const meta = (key, name, value) => set(
        `meta[${key}="${name}"]`,
        () => { const e = document.createElement('meta'); e.setAttribute(key, name); return e; },
        'content',
        value
    );
    document.title = m.title;
    meta('name', 'description', m.description);
    meta('name', 'robots', m.robots);
    meta('property', 'og:url', m.canonical);
    meta('property', 'og:title', m.title);
    meta('property', 'og:description', m.description);
    meta('name', 'twitter:title', m.title);
    meta('name', 'twitter:description', m.description);
    set('link[rel="canonical"]', () => { const e = document.createElement('link'); e.rel = 'canonical'; return e; }, 'href', m.canonical);
    let ld = document.getElementById('ld-json');
    if (!ld) { ld = document.createElement('script'); ld.type = 'application/ld+json'; ld.id = 'ld-json'; document.head.appendChild(ld); }
    ld.textContent = JSON.stringify(m.jsonLd);
}
