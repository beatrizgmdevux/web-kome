// Datos del negocio en un único sitio. Se usan para los datos estructurados
// (schema.org) que leen Google y las herramientas de IA, y para /llms.txt.
// Si cambia el horario, el teléfono o la dirección, cámbialo aquí y en el
// Footer para que todo coincida.
import rawMenu from '@/data/menu.json';
import { GLOVO_URL, ORDER_URL } from '@/data/site';

export const SITE_URL = 'https://asadorkomekome.netlify.app';

export const BUSINESS = {
  name: 'Asador Kome Kome',
  alternateName: 'Asador de pollos Kome Kome',
  description:
    'Asador de pollos en Torremolinos (Málaga): pollo asado, camperos malagueños, burgers, entrepanes y ensaladas. Pedidos online para recoger en el local, junto al Parque de la Batería, y a domicilio a través de Glovo.',
  telephone: '+34952376259',
  telephoneDisplay: '952 37 62 59',
  email: 'hamburgueseria.komekome20@gmail.com',
  street: 'Avenida del Carmelo, 21',
  locality: 'Torremolinos',
  region: 'Málaga',
  postalCode: '29620',
  country: 'ES',
  latitude: 36.6146154,
  longitude: -4.5090629,
  mapsUrl: 'https://www.google.com/maps/place/Asador+de+pollos+Kome+Kome/@36.6146154,-4.5090629,17z/data=!4m6!3m5!1s0xd72fb8856eebdc1:0xf399a48f9f5e2c92!8m2!3d36.6146154!4d-4.5090629!16s%2Fg%2F1q5bp42zn',
  instagram: 'https://www.instagram.com/komekomehamb/',
  facebook: 'https://www.facebook.com/komekomeburger',
  orderUrl: ORDER_URL,
  glovoUrl: GLOVO_URL,
  // Horario: miércoles a sábado mediodía y noche, domingo solo mediodía.
  hours: [
    { days: ['Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '12:00', closes: '16:00' },
    { days: ['Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '20:00', closes: '23:00' },
    { days: ['Sunday'], opens: '12:00', closes: '16:00' },
  ],
  hoursText: 'Miércoles a sábado de 12:00 a 16:00 y de 20:00 a 23:00. Domingo de 12:00 a 16:00. Lunes y martes cerrado.',
  // Horario especial (festivos, Navidad...). Solo los días que cambian
  // respecto al horario normal. Google lo lee con validFrom/validThrough,
  // así que puede quedarse aunque pase la fecha; bórralo cuando ya no aplique.
  specialHours: [
    { from: '2026-12-21', to: '2026-12-21', opens: '12:00', closes: '16:00' },
    { from: '2026-12-21', to: '2026-12-21', opens: '20:00', closes: '23:00' },
    { from: '2026-12-22', to: '2026-12-22', opens: '12:00', closes: '16:00' },
    { from: '2026-12-22', to: '2026-12-22', opens: '20:00', closes: '23:00' },
    { from: '2026-12-23', to: '2026-12-23', opens: '12:00', closes: '16:00' },
    // Cerrado por vacaciones (00:00 a 00:00 = cerrado todo el día).
    { from: '2026-12-24', to: '2027-01-06', opens: '00:00', closes: '00:00' },
  ],
  specialHoursText:
    'Horario especial de Navidad 2026: del miércoles 16 al sábado 19 de diciembre, de 12:00 a 16:00 y de 20:00 a 23:00; domingo 20, solo de 12:00 a 16:00; lunes 21 y martes 22, de 12:00 a 16:00 y de 20:00 a 23:00; miércoles 23, solo de 12:00 a 16:00. Cerrado por vacaciones del 24 de diciembre al 6 de enero; volvemos el jueves 7 de enero de 2027.',
};

type Price = string | Record<string, string>;
type MenuItem = { name: string; price: Price; description?: string };
type MenuCategory = { description?: string; items: MenuItem[] };

const menu = rawMenu as Record<string, MenuCategory>;

/** "6,20€" -> "6.20" */
const toNumber = (p: string) => p.replace(/[^\d,.]/g, '').replace(',', '.');

const offers = (price: Price) =>
  typeof price === 'string'
    ? { '@type': 'Offer', price: toNumber(price), priceCurrency: 'EUR' }
    : Object.entries(price).map(([size, p]) => ({
        '@type': 'Offer',
        name: size,
        price: toNumber(p),
        priceCurrency: 'EUR',
      }));

/** La carta completa como schema.org/Menu, generada desde menu.json. */
export function menuSchema() {
  return {
    '@type': 'Menu',
    '@id': `${SITE_URL}/#carta`,
    name: 'Carta de Asador Kome Kome',
    url: `${SITE_URL}/#carta`,
    inLanguage: 'es',
    hasMenuSection: Object.entries(menu).map(([section, cat]) => ({
      '@type': 'MenuSection',
      name: section,
      ...(cat.description ? { description: cat.description } : {}),
      hasMenuItem: cat.items.map((item) => ({
        '@type': 'MenuItem',
        name: item.name,
        ...(item.description ? { description: item.description } : {}),
        offers: offers(item.price),
      })),
    })),
  };
}

/** Ficha del restaurante (schema.org/Restaurant). */
export function restaurantSchema({ withMenu = false } = {}) {
  return {
    '@context': 'https://schema.org',
    '@type': ['Restaurant', 'FastFoodRestaurant'],
    '@id': `${SITE_URL}/#restaurante`,
    name: BUSINESS.name,
    alternateName: BUSINESS.alternateName,
    description: BUSINESS.description,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/NuevoLogoBlack640px.png`,
    // Fotos reales de producto (las mismas que la carta): ayudan a Google y a los
    // asistentes de IA a asociar el local con camperos, burgers y pollo asado.
    image: [
      `${SITE_URL}/products/como-una-cabra-960.webp`,
      `${SITE_URL}/products/pollo-mixto-960.webp`,
      `${SITE_URL}/products/iberica-960.webp`,
      `${SITE_URL}/products/patatas-gochas-960.webp`,
      `${SITE_URL}/pollo.jpg`,
    ],
    telephone: BUSINESS.telephone,
    email: BUSINESS.email,
    priceRange: '€',
    servesCuisine: ['Pollo asado', 'Camperos', 'Hamburguesas', 'Comida rápida', 'Comida española'],
    acceptsReservations: false,
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS.street,
      addressLocality: BUSINESS.locality,
      addressRegion: BUSINESS.region,
      postalCode: BUSINESS.postalCode,
      addressCountry: BUSINESS.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: BUSINESS.latitude,
      longitude: BUSINESS.longitude,
    },
    hasMap: BUSINESS.mapsUrl,
    areaServed: { '@type': 'City', name: 'Torremolinos' },
    openingHoursSpecification: BUSINESS.hours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
    specialOpeningHoursSpecification: BUSINESS.specialHours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      validFrom: h.from,
      validThrough: h.to,
      opens: h.opens,
      closes: h.closes,
    })),
    sameAs: [BUSINESS.instagram, BUSINESS.facebook, BUSINESS.mapsUrl],
    potentialAction: [{
      '@type': 'OrderAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: BUSINESS.orderUrl,
        inLanguage: 'es',
        actionPlatform: [
          'https://schema.org/DesktopWebPlatform',
          'https://schema.org/MobileWebPlatform',
        ],
      },
      deliveryMethod: 'https://schema.org/OnSitePickup',
    }, {
      // Reparto a domicilio a través de Glovo (solo texto/enlace, sin logo).
      '@type': 'OrderAction',
      name: 'Pedir a domicilio con Glovo',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: BUSINESS.glovoUrl,
        inLanguage: 'es',
        actionPlatform: [
          'https://schema.org/DesktopWebPlatform',
          'https://schema.org/MobileWebPlatform',
          'https://schema.org/IOSPlatform',
          'https://schema.org/AndroidPlatform',
        ],
      },
    }],
    hasMenu: withMenu ? menuSchema() : `${SITE_URL}/#carta`,
  };
}

/** Texto plano de la carta, para /llms.txt. */
export function menuAsText() {
  return Object.entries(menu)
    .map(([section, cat]) => {
      const lines = cat.items.map((item) => {
        const price =
          typeof item.price === 'string'
            ? item.price
            : Object.entries(item.price).map(([s, p]) => `${s} ${p}`).join(' / ');
        return `- ${item.name}: ${price}${item.description ? ` (${item.description})` : ''}`;
      });
      return `### ${section}\n\n${lines.join('\n')}`;
    })
    .join('\n\n');
}
