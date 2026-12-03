import type { Config } from '@react-router/dev/config'

/**
 * Static build for GitHub Pages:
 * - ssr: false  -> no server at runtime
 * - prerender   -> every static route is emitted as its own `<path>/index.html`,
 *                  so direct links are real HTML.
 * Unknown paths fall back to 404.html (scripts/spa-404.mjs), which boots the
 * app and renders the catch-all route client-side.
 */
export default {
  ssr: false,
  prerender: true,
  basename: process.env.BASE_PATH ?? '/',
} satisfies Config
