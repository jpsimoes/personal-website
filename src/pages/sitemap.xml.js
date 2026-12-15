import { getCollection } from 'astro:content';

export async function GET(context) {
  const essays = await getCollection('writing');
  const paths = ['/', '/speaking/', ...essays.map(({ id }) => `/writing/${id}/`).sort()];
  const entries = paths.map((path) => {
    const url = new URL(path, context.site).href.replaceAll('&', '&amp;');
    return `  <url><loc>${url}</loc></url>`;
  });
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    '</urlset>',
  ].join('\n');
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
