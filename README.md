# pirr homepage

React Router (framework mode, static prerender) + lucide-react, deployed to GitHub Pages.
Setup copied from hephaistos-io/homepage; design to follow.

```bash
npm install
npm run dev        # local dev server
npm run build      # prerendered static site in build/client
BASE_PATH=/pirr-homepage/ npm run build && BASE_PATH=/pirr-homepage/ npm run preview  # as deployed
npm run typecheck
```

## Static hosting

`react-router.config.ts` sets `ssr: false` and `prerender: true`, so every
static route is written as `build/client/<path>/index.html`. Unknown paths:
`scripts/spa-404.mjs` copies the SPA fallback to `404.html`, which GitHub Pages
serves for missing files; the app boots and renders the catch-all route.

Deploy: `.github/workflows/deploy.yml` builds on push to `main`. In repo
Settings → Pages, set Source to "GitHub Actions".

The site currently lives at `https://hephaistos-io.github.io/pirr-homepage/`,
so the workflow builds with `BASE_PATH=/pirr-homepage/`. For a custom domain:
add `public/CNAME`, set `BASE_PATH: /` in the workflow, and configure the
domain in Settings → Pages.
