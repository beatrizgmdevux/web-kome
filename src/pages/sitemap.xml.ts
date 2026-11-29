// Sitemap para Google. Añade aquí cualquier página nueva que deba aparecer en buscadores.
import type { APIRoute } from 'astro';
import { SITE_URL } from '@/data/business';

const pages = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/contacto/', changefreq: 'monthly', priority: '0.8' },
  { path: '/aviso-legal/', changefreq: 'yearly', priority: '0.2' },
  { path: '/politica-privacidad/', changefreq: 'yearly', priority: '0.2' },
  { path: '/politica-cookies/', changefreq: 'yearly', priority: '0.2' },
];

export const GET: APIRoute = () => {
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = pages
    .map(
      (p) =>
        `  <url>\n    <loc>${SITE_URL}${p.path}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${p.changefreq}</changefreq>\n    <priority>${p.priority}</priority>\n  </url>`
    )
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
