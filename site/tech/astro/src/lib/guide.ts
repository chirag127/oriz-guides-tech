// Build-time helpers for the GuideLayout: checklist from the post's own list, related posts by score.
export function extractChecklist(raw: string): string[] {
  const lines = raw.replace(/\r\n/g, '\n').split('\n');
  const items: string[] = [];
  let inSection = false;
  let inFence = false;
  for (const line of lines) {
    if (/^\s*(```|~~~)/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    if (/^##\s+/.test(line)) {
      if (inSection) break;
      inSection = /^##\s+.*\bchecklist\b/i.test(line);
      continue;
    }
    if (!inSection) continue;
    const m = /^\s{0,3}(?:[-*+]|\d+[.)])\s+(?:\[[ xX]\]\s+)?(.+)$/.exec(line);
    if (!m?.[1]) continue;
    const text = m[1]
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/<[^>]+>/g, '')
      .replace(/\*\*([^*]+)\*\*/g, '$1')
      .replace(/`([^`]+)`/g, '$1')
      .replace(/\s+/g, ' ')
      .trim();
    if (text) items.push(text);
  }
  return items;
}

interface Meta {
  slug: string;
  category: string;
  subcategory?: string;
  tags?: unknown[];
  updated?: Date;
  published: Date;
}

export function relatedFor<T extends { data: Meta }>(post: T, all: readonly T[], limit = 4): T[] {
  const d = post.data;
  const tags = new Set((Array.isArray(d.tags) ? d.tags : []).map((t) => String(t).toLowerCase()));
  const time = (p: T) => (p.data.updated ?? p.data.published).getTime();
  return all
    .filter((o) => o.data.slug !== d.slug)
    .map((o) => {
      let score = 0;
      if (o.data.category === d.category) score += 2;
      if (o.data.category === d.category && o.data.subcategory === d.subcategory) score += 3;
      for (const t of (Array.isArray(o.data.tags) ? o.data.tags : [])) if (tags.has(String(t).toLowerCase())) score += 1;
      return { o, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score || time(b.o) - time(a.o))
    .slice(0, limit)
    .map((r) => r.o);
}
