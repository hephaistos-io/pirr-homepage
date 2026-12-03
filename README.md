# pirr homepage

React Router (framework mode, static prerender) + lucide-react, deployed to GitHub Pages.
Setup copied from hephaistos-io/homepage; design to follow.

```bash
npm install
npm run dev        # local dev server
npm run build      # prerendered static site in build/client
npm run preview    # serve build/client like GitHub Pages
npm run typecheck
```

## Static hosting

`react-router.config.ts` sets `ssr: false` and `prerender: true`, so every
static route is written as `build/client/<path>/index.html`. Unknown paths:
`scripts/spa-404.mjs` copies the SPA fallback to `404.html`, which GitHub Pages
serves for missing files; the app boots and renders the catch-all route.

Deploy: `.github/workflows/deploy.yml` builds on push to `main`. In repo
Settings → Pages, set Source to "GitHub Actions".

Custom domain: `public/CNAME` (pirr.dev), so the site lives at `/` and the
workflow builds with `BASE_PATH=/`. In Settings → Pages, set the custom domain
to pirr.dev. DNS: `A` records for the apex to GitHub Pages' IPs
(185.199.108.153, .109.153, .110.153, .111.153), optionally `www` CNAME to
`hephaistos-io.github.io`. `BASE_PATH` only needs changing if the site moves to
a sub-path; `scripts/spa-404.mjs` handles that case too.
