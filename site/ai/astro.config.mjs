// @ts-check
import mdx from '@astrojs/mdx'
import react from '@astrojs/react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'
import { fileURLToPath } from 'node:url'
import { remarkGlossary } from './src/lib/remark-glossary.ts'
import { remarkMermaid } from './src/lib/remark-mermaid.ts'

export default defineConfig({
  site: 'https://oriz.in',
  base: '/blog/ai',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [react(), mdx()],
  markdown: {
    remarkPlugins: [remarkMermaid, remarkGlossary],
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
  vite: {
    plugins: [tailwindcss()],
    resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  },
})
