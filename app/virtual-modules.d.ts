// Provided by the releaseManifest() plugin in vite.config.ts.
declare module 'virtual:release-manifest' {
  import type { Manifest } from './release'
  const manifest: Manifest
  /** The day the build read the manifest, YYYY-MM-DD. */
  export const fetchedAt: string
  export default manifest
}
