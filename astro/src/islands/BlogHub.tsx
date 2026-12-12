import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Clock, Calendar, Search, Laptop, Code, Smartphone, AppWindow, Shield, Accessibility, AlertTriangle, ShoppingCart, BookOpen } from 'lucide-react';
type P = { t: string; d: string; c: string; ct: string; u: string; date: string; m: number; ts: number; isNew?: boolean };
const ICONS: Record<string, any> = { 'computers-and-home-tech': Laptop, 'developer-and-web': Code, 'phones-and-wearables': Smartphone, 'devices-and-apps': AppWindow, 'privacy-and-security': Shield, 'productivity-and-accessibility': Accessibility, 'scams-and-fraud': AlertTriangle, 'smart-buying-india': ShoppingCart };
export const Icon = ({ c }: { c: string }) => { const I = ICONS[c] ?? BookOpen; return <span className="grid size-9 shrink-0 place-items-center rounded-md bg-primary/10 text-primary"><I className="size-5" aria-hidden="true" /></span>; };
const Meta = ({ p }: { p: P }) => <span className="flex flex-wrap items-center gap-3 text-sm text-foreground/75"><span className="inline-flex items-center gap-1"><Calendar className="size-3.5" aria-hidden="true" />{p.date}</span><span className="inline-flex items-center gap-1"><Clock className="size-3.5" aria-hidden="true" />{p.m} min read</span>{p.isNew && <span className="rounded-full bg-primary px-2 py-0.5 text-xs font-medium text-primary-foreground">New</span>}</span>;
export default function BlogHub({ posts, cats, base }: { posts: P[]; cats: { c: string; ct: string; n: number }[]; base: string }) {
  const [q, setQ] = useState(''); const [cat, setCat] = useState('');
  const newest = Math.max(...posts.map((p) => p.ts)); const spread = posts.some((p) => newest - p.ts > 7 * 864e5);
  posts = posts.map((p) => ({ ...p, isNew: spread && newest - p.ts < 7 * 864e5 }));
  useEffect(() => { const k = (e: KeyboardEvent) => { if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !(e.target instanceof HTMLInputElement))) { e.preventDefault(); document.getElementById('hub-q')?.focus(); } }; addEventListener('keydown', k); return () => removeEventListener('keydown', k); }, []);
  const hits = useMemo(() => { const s = q.trim().toLowerCase(); return posts.filter((p) => (!cat || p.c === cat) && (!s || (p.t + ' ' + p.d).toLowerCase().includes(s))); }, [q, cat, posts]);
  const filtering = q.trim() !== '' || cat !== '';
  const chip = (on: boolean) => `inline-flex min-h-11 shrink-0 snap-start items-center gap-1.5 rounded-full border px-4 text-sm font-medium transition ${on ? 'border-primary bg-primary text-primary-foreground' : 'bg-card hover:bg-muted'}`;
  return <div>
    <div className="relative mx-auto mb-4 max-w-2xl"><Search className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-foreground/60" aria-hidden="true" />
      <label htmlFor="hub-q" className="sr-only">Search guides</label>
      <input id="hub-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Search ${posts.length} guides`} className="h-12 w-full rounded-lg border bg-background pl-11 pr-16 text-base shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-ring" /><kbd aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded border bg-muted px-1.5 text-xs sm:block">Ctrl K</kbd></div>
    <div role="group" aria-label="Filter by category" className="sticky top-0 z-30 -mx-4 mb-8 flex snap-x gap-2 overflow-x-auto lg:flex-wrap [mask-image:linear-gradient(to_right,black_90%,transparent)] lg:[mask-image:none] bg-background/95 px-4 py-2 backdrop-blur lg:top-14">
      <button type="button" aria-pressed={!cat} className={chip(!cat)} onClick={() => setCat('')}>All</button>
      {cats.map((k) => <button key={k.c} type="button" aria-pressed={cat === k.c} className={chip(cat === k.c)} onClick={() => setCat(cat === k.c ? '' : k.c)}>{k.ct} <span className="tabular-nums opacity-80">{k.n}</span></button>)}
    </div>
    {filtering ? <section aria-live="polite"><h2 className="mb-4 text-xl font-semibold">{hits.length} {hits.length === 1 ? 'guide' : 'guides'} found</h2>
      <ul className="grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(min(100%,22rem),1fr))]">{hits.map((p) => <li key={p.u}><a href={p.u} className="block h-full rounded-xl border bg-card p-5 transition hover:border-primary hover:shadow-md"><span className="mb-2 block text-sm font-medium text-primary">{p.ct}</span><span className="mb-2 block text-lg font-semibold leading-snug">{p.t}</span><span className="mb-3 line-clamp-2 block text-foreground/80">{p.d}</span><Meta p={p} /></a></li>)}</ul>
      {hits.length === 0 && <p className="text-foreground/80">No guide matches. Try a shorter word.</p>}</section>
    : <Sections posts={posts} cats={cats} base={base} />}
  </div>;
}
function Sections({ posts, cats, base }: { posts: P[]; cats: { c: string; ct: string; n: number }[]; base: string }) {
  const latest = [...posts].sort((a, b) => +new Date(b.date) - +new Date(a.date)); const [f, ...rest] = latest;
  return <>
    <section aria-labelledby="latest" className="mb-12"><h2 id="latest" className="mb-4 text-2xl font-semibold">Latest guides</h2>
      <div className="grid gap-4 lg:grid-cols-3">
        <a href={f.u} className="rounded-xl border bg-gradient-to-br from-primary/10 to-card p-6 transition hover:border-primary hover:shadow-md lg:col-span-2 lg:row-span-2"><span className="mb-3 flex items-center gap-2 text-sm font-medium text-primary"><Icon c={f.c} />Featured · {f.ct}</span><span className="mb-3 block text-2xl font-bold leading-tight md:text-3xl">{f.t}</span><span className="mb-4 line-clamp-3 block text-lg text-foreground/80">{f.d}</span><Meta p={f} /></a>
        {rest.slice(0, 2).map((p) => <a key={p.u} href={p.u} className="rounded-xl border bg-card p-5 transition hover:border-primary hover:shadow-md"><span className="mb-2 block text-sm font-medium text-primary">{p.ct}</span><span className="mb-2 line-clamp-2 block text-lg font-semibold leading-snug">{p.t}</span><Meta p={p} /></a>)}
      </div></section>
    <h2 className="mb-4 text-2xl font-semibold">Browse by topic</h2>
    <div className="grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(min(100%,22rem),1fr))]">{cats.map((k) => { const list = posts.filter((p) => p.c === k.c);
      return <section key={k.c} id={k.c} className="flex flex-col scroll-mt-32 rounded-xl border bg-card p-5 shadow-sm">
        <h3 className="mb-3 flex items-center gap-3 text-lg font-semibold"><Icon c={k.c} /><a href={`${base}${k.c}/`} className="hover:text-primary hover:underline underline-offset-4">{k.ct}</a><span className="ml-auto rounded-full bg-muted px-2.5 py-0.5 text-sm tabular-nums">{k.n}</span></h3>
        <ul className="divide-y">{list.slice(0, 3).map((p) => <li key={p.u}><a href={p.u} className="block py-2.5 hover:text-primary"><span className="block font-medium leading-snug underline-offset-4 hover:underline">{p.t}</span><span className="mt-1 block text-sm text-foreground/75">{p.date} · {p.m} min{p.isNew ? ' · New' : ''}</span></a></li>)}</ul>
        {k.n > 3 && <a href={`${base}${k.c}/`} className="mt-auto pt-2 inline-flex min-h-11 items-center gap-1 font-medium text-primary hover:underline">View all {k.n} guides <ArrowRight className="size-4" aria-hidden="true" /></a>}
      </section>; })}</div>
  </>;
}
