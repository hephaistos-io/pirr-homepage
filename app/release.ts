import manifest from 'virtual:release-manifest'

/**
 * Releases, read from the app's update manifest at build time (see
 * releaseManifest() in vite.config.ts). The current revision, its date and the
 * release notes sheet all come from here: never type a version into the site.
 */
export type NoteSection = { kind?: string; items: string[] }
export type Release = { version: string; date: string; sections: NoteSection[]; summary: string }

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

const raw = manifest.releases?.length
  ? manifest.releases
  : [{ version: manifest.version, date: manifest.pub_date.slice(0, 10), notes: manifest.notes ?? '' }]

/** Every release, newest first. */
export const RELEASES: readonly Release[] = raw.map((r) => {
  const sections = parseNotes(r.notes)
  return { version: r.version, date: r.date, sections, summary: summarize(sections) }
})

/** The current release: the site's revision and date. */
export const LATEST: Release = RELEASES.find((r) => r.version === manifest.version) ?? {
  version: manifest.version,
  date: manifest.pub_date.slice(0, 10),
  sections: [],
  summary: 'Notes',
}
