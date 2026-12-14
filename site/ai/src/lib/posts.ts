import { type CollectionEntry, getCollection, render } from 'astro:content';
import {
  estimateReadingMinutes,
  extractChecklistFromMarkdown,
  extractFaqsFromMarkdown,
  findRelatedPosts,
  normalizeDate,
  type PostSummary,
  sortPosts,
} from './blog.ts';
import { AI_CATEGORIES, formatSlugLabel, getCategory, getSubcategory } from './taxonomy.ts';

type Entry = CollectionEntry<'posts'>;

function toSummary(entry: Entry): PostSummary {
  const d = entry.data;
  return {
    slug: d.slug,
    title: d.title,
    description: d.description,
    hub: d.hub,
    category: d.category,
    subcategory: d.subcategory,
    tags: d.tags,
    type: d.type,
    tldr: d.tldr,
    author: d.author,
    published: normalizeDate(d.published),
    updated: normalizeDate(d.updated),
    lastChecked: normalizeDate(d.lastChecked),
    ymyl: d.ymyl,
    sensitive: d.sensitive,
    sources: d.sources,
    readingMinutes: estimateReadingMinutes(entry.body ?? ''),
  };
}

let cache: Promise<{ entries: Entry[]; summaries: readonly PostSummary[] }> | null = null;
function load() {
  cache ??= getCollection('posts').then((entries) => ({
    entries,
    summaries: sortPosts(entries.map(toSummary)),
  }));
  return cache;
}

export async function getAllPosts(): Promise<readonly PostSummary[]> {
  return (await load()).summaries;
}

export async function getAllSlugs(): Promise<string[]> {
  return (await getAllPosts()).map((p) => p.slug);
}

export async function getPostsByCategory(category: string): Promise<readonly PostSummary[]> {
  return (await getAllPosts()).filter((p) => p.category === category);
}

export async function getPostsBySubcategory(category: string, sub: string): Promise<readonly PostSummary[]> {
  return (await getAllPosts()).filter((p) => p.category === category && p.subcategory === sub);
}

export async function getLoadedPost(slug: string) {
  const { entries, summaries } = await load();
  const entry = entries.find((e) => e.data.slug === slug);
  const summary = summaries.find((p) => p.slug === slug);
  if (!entry || !summary) return null;
  const { Content, headings } = await render(entry);
  return {
    summary,
    Content,
    headings,
    faqs: extractFaqsFromMarkdown(entry.body ?? ''),
    checklist: extractChecklistFromMarkdown(entry.body ?? ''),
  };
}

export async function getRelatedForPost(post: PostSummary, limit = 4): Promise<readonly PostSummary[]> {
  return findRelatedPosts(post, await getAllPosts(), limit);
}

export async function getActiveCategories(): Promise<readonly { slug: string; count: number }[]> {
  const posts = await getAllPosts();
  return AI_CATEGORIES.map((c) => ({
    slug: c.slug,
    count: posts.filter((p) => p.category === c.slug).length,
  })).filter((c) => c.count > 0);
}

export async function getActiveSubcategories(): Promise<
  readonly { category: string; subcategory: string; count: number }[]
> {
  const counts = new Map<string, number>();
  for (const post of await getAllPosts()) {
    const key = `${post.category}/${post.subcategory}`;
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return [...counts].map(([key, count]) => {
    const [category = '', subcategory = ''] = key.split('/');
    return { category, subcategory, count };
  });
}

export function getCategoryLabel(slug: string): string {
  return getCategory(slug)?.name ?? formatSlugLabel(slug);
}

export function getSubcategoryLabel(categorySlug: string, subcategorySlug: string): string {
  return getSubcategory(categorySlug, subcategorySlug)?.name ?? formatSlugLabel(subcategorySlug);
}

export interface SidebarGroup {
  readonly slug: string;
  readonly title: string;
  readonly count: number;
  readonly items: readonly { title: string; href: string; count: number }[];
}

/** Sidebar tree: each category with posts, and its subcategories that have posts. */
export async function getSidebarGroups(): Promise<SidebarGroup[]> {
  const [cats, subs] = await Promise.all([getActiveCategories(), getActiveSubcategories()]);
  return cats.map((c) => ({
    slug: c.slug,
    title: getCategory(c.slug)?.shortName ?? formatSlugLabel(c.slug),
    count: c.count,
    items: subs
      .filter((s) => s.category === c.slug)
      .map((s) => ({
        title: getSubcategoryLabel(s.category, s.subcategory),
        href: `/${s.category}/${s.subcategory}/`,
        count: s.count,
      })),
  }));
}
