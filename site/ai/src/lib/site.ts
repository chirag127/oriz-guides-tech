export const BASE_PATH = '/blog/ai';
export const SITE_ORIGIN = 'https://oriz.in';
export const SITE_URL = `${SITE_ORIGIN}${BASE_PATH}/`;
export const PAGE_SIZE = 12;

export const site = {
  name: 'Oriz AI Blog',
  url: SITE_URL,
  tagline:
    'Practical guides to AI assistants, coding agents, local models, Indian-language AI and automation.',
  description:
    'India-first guides to ChatGPT, Gemini, Claude, Perplexity, coding agents, local LLMs, BHASHINI, Sarvam, AI pricing in rupees and automation workflows.',
} as const;

export function toAbsoluteUrl(appPath: string): string {
  const clean = appPath.startsWith('/') ? appPath : `/${appPath}`;
  if (clean === BASE_PATH || clean.startsWith(`${BASE_PATH}/`)) {
    return `${SITE_ORIGIN}${clean}`;
  }
  return `${SITE_ORIGIN}${BASE_PATH}${clean}`;
}

/** Puts the hub base path in front of an app path. Absolute URLs pass through. */
export function withBase(path: string): string {
  if (/^[a-z][a-z0-9+.-]*:/i.test(path) || path.startsWith('//')) return path;
  const clean = path.startsWith('/') ? path : `/${path}`;
  return clean === BASE_PATH || clean.startsWith(`${BASE_PATH}/`) ? clean : `${BASE_PATH}${clean}`;
}
