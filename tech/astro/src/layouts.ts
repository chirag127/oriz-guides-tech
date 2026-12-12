import { getCollection } from 'astro:content';
export const BASE = '/read/blog/tech/';
export const title = (s: string) => s.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase()).replace(/\bindia\b/g, 'India');
export const readMins = (body = '') => Math.max(1, Math.round(body.split(/\s+/).length / 220));
export const fmtDate = (d: Date) => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
export async function nav() {
  const posts = (await getCollection('posts')).sort((a, b) => a.data.title.localeCompare(b.data.title));
  const cats = [...new Set(posts.map((p) => p.data.category))].sort();
  const count = (c: string) => posts.filter((p) => p.data.category === c).length;
  return { posts, groups: [{ label: 'Sections', items: [{ label: 'All guides', href: BASE }, ...cats.map((c) => ({ label: `${title(c)} (${count(c)})`, href: `${BASE}${c}/` }))] }], cats };
}
