import { getCollection } from 'astro:content';
export const BASE = '/read/blog/tech/';
export const title = (s: string) => s.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase());
export async function nav() {
  const posts = (await getCollection('posts')).sort((a, b) => a.data.title.localeCompare(b.data.title));
  const cats = [...new Set(posts.map((p) => p.data.category))].sort();
  return { posts, groups: [{ label: 'Sections', items: [{ label: 'All guides', href: BASE }, ...cats.map((c) => ({ label: title(c), href: `${BASE}${c}/` }))] }], cats };
}
