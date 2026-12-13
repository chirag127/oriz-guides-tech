import { getCollection } from 'astro:content';
import { BASE } from '../layouts';
const esc = (s: string) => s.replace(/[<>&'"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' })[c]!);
export async function GET() {
  const posts = (await getCollection('posts')).sort((a, b) => +(b.data.updated ?? b.data.published) - +(a.data.updated ?? a.data.published));
  const items = posts.map((p) => { const u = `https://oriz.in${BASE}${p.data.category}/${p.data.slug}/`;
    return `<item><title>${esc(p.data.title)}</title><link>${u}</link><guid>${u}</guid><description>${esc(p.data.description)}</description><pubDate>${p.data.published.toUTCString()}</pubDate></item>`; }).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Oriz Tech</title><link>https://oriz.in${BASE}</link><description>Plain tech guides for India.</description>${items}</channel></rss>`, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
