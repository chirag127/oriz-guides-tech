import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
export default defineConfig({
  site: 'https://oriz.in', base: '/read/blog/tech/', trailingSlash: 'always',
  build: { format: 'directory' },
  markdown: { remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex] },
  integrations: [mdx()], vite: { plugins: [tailwindcss()] },
});
