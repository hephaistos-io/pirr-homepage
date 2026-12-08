# pirr homepage

The product site of πr² (pi-r-squared), drawn as a set of drawing sheets.
React Router (framework mode, static prerender), deployed to GitHub Pages.

```bash
npm install
npm run dev        # local dev server (fetches the release manifest)
npm run dev:offline  # same, with dev/release-manifest.sample.json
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

## Content that updates itself

Nothing numbered or versioned is typed into the pages.

- **Sheets** (`app/sheets.ts`): the ordered list of pages. Routes, navigation,
  "Drawing n" and "Sheet n of N" in the title block, and the 404 page's list
  come from it.
- **Features** (`app/features/<nn>-<slug>/`): one folder per feature with
  `feature.ts` and an optional `screenshot.png`. Letters, group ranges and the
  Overview's links are derived. See `.claude/skills/add-feature/SKILL.md`.
- **Releases**: each visit reads the app's update manifest
  (`https://updates.pirr.dev/stable/latest.json`, `ReleaseProvider`) and shows
  the title block's Rev and Date, the Overview's stamp and the release notes
  sheet from it. The build reads the same manifest (`releaseManifest()` in
  `vite.config.ts`) for the prerendered HTML and as the fallback: if the
  visit-time read fails, the build's copy stays and the page says it may be
  out of date. A build that cannot read the manifest fails. Offline, set
  `RELEASE_MANIFEST_FILE=dev/release-manifest.sample.json`; to try another
  manifest, `RELEASE_MANIFEST_URL=…`. The deploy workflow also rebuilds daily
  to keep the fallback fresh. The visit-time read needs updates.pirr.dev to
  allow pirr.dev in its CORS policy.
