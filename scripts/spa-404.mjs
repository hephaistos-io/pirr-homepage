// Post-build: shape build/client the way GitHub Pages serves it.
//
// GitHub Pages serves 404.html for any path without a file. Using the SPA
// fallback there means unknown URLs still boot the app, which then renders
// the matching client route (or the catch-all "not found" route).
//
// With BASE_PATH=/ React Router writes the fallback to __spa-fallback.html.
// With a sub-path (e.g. /pirr-homepage/) it writes prerendered pages under
// build/client/pirr-homepage/ and the fallback to build/client/index.html.
// Pages already serves the artifact at that sub-path, so move the pages up
// one level; asset URLs keep the prefix and resolve correctly.
import { cpSync, existsSync, renameSync, rmSync } from 'node:fs'

const out = 'build/client'
const base = (process.env.BASE_PATH ?? '/').replace(/^\/+|\/+$/g, '')

if (!base) {
  renameSync(`${out}/__spa-fallback.html`, `${out}/404.html`)
} else {
  renameSync(`${out}/index.html`, `${out}/404.html`)
  if (existsSync(`${out}/${base}`)) {
    cpSync(`${out}/${base}`, out, { recursive: true })
    rmSync(`${out}/${base}`, { recursive: true })
  }
}
console.log(`SPA fallback -> ${out}/404.html${base ? `; pages moved up from /${base}/` : ''}`)
