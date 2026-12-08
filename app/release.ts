import built, { fetchedAt } from 'virtual:release-manifest'

/**
 * Releases, from the app's update manifest. The page reads the manifest when
 * someone visits (ReleaseProvider); the copy read at build time (see
 * releaseManifest() in vite.config.ts) is what the prerendered HTML shows and
 * the fallback when the visit-time read fails. Never type a version into the site.
 */
export type NoteSection = { kind?: string; items: string[] }
export type Release = { version: string; date: string; sections: NoteSection[]; summary: string }
export type Manifest = {
  version: string
  notes?: string
  pub_date: string
  releases?: { version: string; date: string; notes: string }[]
}
export type Releases = { all: readonly Release[]; latest: Release }

/**
 * Notes are plain text, as the app shows them: sections separated by a blank
 * line, each a "Kind:" line followed by "- item" lines. A section without a
 * "Kind:" line (the first release's notes) is kept as plain paragraphs.
 */
export function parseNotes(notes: string): NoteSection[] {
  return notes
    .trim()
    .split(/\n\s*\n/)
    .map((block) => {
      const lines = block.split('\n').map((l) => l.trim()).filter(Boolean)
      const kind = /^([^-].*):$/.exec(lines[0] ?? '')?.[1]
      const body = kind ? lines.slice(1) : lines
      const items: string[] = []
      for (const line of body) {
        if (line.startsWith('- ')) items.push(line.slice(2))
        else if (items.length && kind) items[items.length - 1] += ` ${line}`
        else items.push(line)
      }
      return { kind, items }
    })
    .filter((s) => s.items.length)
}

const summarize = (sections: NoteSection[]) =>
  sections
    .filter((s) => s.kind)
    .map((s) => `${s.items.length} ${s.kind!.toLowerCase()}`)
    .join(' · ') || 'Notes'

/** Whether a value read over the network has the manifest's shape. */
export function isManifest(m: unknown): m is Manifest {
  const x = m as Manifest
  return (
    typeof x?.version === 'string' &&
    typeof x.pub_date === 'string' &&
    (x.releases === undefined ||
      (Array.isArray(x.releases) &&
        x.releases.every((r) => typeof r?.version === 'string' && typeof r.date === 'string' && typeof r.notes === 'string')))
  )
}

export function releasesFrom(manifest: Manifest): Releases {
  const raw = manifest.releases?.length
    ? manifest.releases
    : [{ version: manifest.version, date: manifest.pub_date.slice(0, 10), notes: manifest.notes ?? '' }]
  const all = raw.map((r) => {
    const sections = parseNotes(r.notes)
    return { version: r.version, date: r.date, sections, summary: summarize(sections) }
  })
  const latest = all.find((r) => r.version === manifest.version) ?? {
    version: manifest.version,
    date: manifest.pub_date.slice(0, 10),
    sections: [],
    summary: 'Notes',
  }
  return { all, latest }
}

/** The releases as read at build time. */
export const BUILT: Releases = releasesFrom(built)
/** When the build read the manifest (YYYY-MM-DD). */
export const BUILT_ON = fetchedAt
