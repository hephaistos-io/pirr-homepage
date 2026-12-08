// Provided by the releaseManifest() plugin in vite.config.ts.
declare module 'virtual:release-manifest' {
  const manifest: {
    version: string
    notes?: string
    pub_date: string
    releases?: { version: string; date: string; notes: string }[]
  }
  export default manifest
}
