import { readFileSync } from 'node:fs'
import mdx from '@mdx-js/rollup'
import { reactRouter } from '@react-router/dev/vite'
import { imageSize } from 'image-size'
import { defineConfig, type Plugin } from 'vite'
import { MANIFEST_URL } from './app/site.ts'

/**
 * `import img from './x.png?dims'` -> `{ src, width, height }`.
 * Dimensions are read at build time so images are laid out at their real
 * aspect ratio before they load (no layout shift).
 */
function imageDims(): Plugin {
  const SUFFIX = '?dims'
  return {
    name: 'image-dims',
    enforce: 'pre',
    async resolveId(source, importer) {
      if (!source.endsWith(SUFFIX)) return null
      const resolved = await this.resolve(source.slice(0, -SUFFIX.length), importer, { skipSelf: true })
      return resolved ? resolved.id + SUFFIX : null
    },
    load(id) {
      if (!id.endsWith(SUFFIX)) return null
      const file = id.slice(0, -SUFFIX.length)
      const { width, height } = imageSize(readFileSync(file))
      if (!width || !height) throw new Error(`Could not read image size: ${file}`)
      return `import src from ${JSON.stringify(file)}\nexport default { src, width: ${width}, height: ${height} }`
    },
  }
}

/**
 * `import manifest from 'virtual:release-manifest'` -> the app's update
 * manifest, read once per build. It is the one source of the current version,
 * its date and every release's notes, so none of them is ever typed into the
 * site: a rebuild picks up a new release (the deploy workflow rebuilds daily and
 * on a `release` dispatch).
 *
 * RELEASE_MANIFEST_FILE=<path> reads a local file instead, for working offline
 * (dev/release-manifest.sample.json has the shape). A build that can read
 * neither fails: a site with no version is worse than the last deployed one.
 */
function releaseManifest(): Plugin {
  const ID = 'virtual:release-manifest'
  let manifest: Promise<string> | undefined
  const read = async () => {
    const file = process.env.RELEASE_MANIFEST_FILE
    const text = file ? readFileSync(file, 'utf8') : await fetchManifest()
    const parsed = JSON.parse(text)
    if (typeof parsed.version !== 'string' || typeof parsed.pub_date !== 'string')
      throw new Error(`The release manifest ${file ?? MANIFEST_URL} has no version or pub_date`)
    return text
  }
  return {
    name: 'release-manifest',
    resolveId: (source) => (source === ID ? `\0${ID}` : null),
    async load(id) {
      if (id !== `\0${ID}`) return null
      manifest ??= read()
      return `export default ${await manifest}\nexport const fetchedAt = ${JSON.stringify(new Date().toISOString().slice(0, 10))}`
    },
  }
}

async function fetchManifest() {
  const url = process.env.RELEASE_MANIFEST_URL ?? MANIFEST_URL
  let response: Response
  try {
    response = await fetch(url, { cache: 'no-store' })
  } catch (error) {
    throw new Error(`Could not fetch the release manifest from ${url} (${error}). Offline? Set RELEASE_MANIFEST_FILE=dev/release-manifest.sample.json`)
  }
  if (!response.ok) throw new Error(`The release manifest at ${url} answered ${response.status}`)
  return response.text()
}

export default defineConfig({
  // Must match `basename` in react-router.config.ts.
  base: process.env.BASE_PATH ?? '/',
  // MDX compiles to a React component at build time; it must run before the
  // React Router plugin sees the module.
  plugins: [imageDims(), releaseManifest(), { enforce: 'pre', ...mdx() }, reactRouter()],
})
