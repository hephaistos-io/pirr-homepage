import { GROUPS, type GroupId } from './groups'
import type { Feature, FeatureMeta } from './types'

/**
 * Every feature, from its folder: app/features/<nn>-<slug>/ holds feature.ts
 * (the text) and at most one screenshot.{png,jpg,jpeg,webp,avif}. Adding a
 * folder adds a card on the next build. Order: by group (groups.ts), then by
 * folder name; the letters A, B, C… follow that order.
 */
const metas = import.meta.glob<FeatureMeta>('./*/feature.ts', { eager: true, import: 'default' })
const shots = import.meta.glob<{ src: string; width: number; height: number }>(
  './*/screenshot.{png,jpg,jpeg,webp,avif}',
  { eager: true, query: '?dims', import: 'default' },
)

// Prerendering reports a thrown error only as a 500; print the reason too.
function fail(message: string): never {
  console.error(`\n${message}\n`)
  throw new Error(message)
}

const folderOf = (path: string) => path.split('/')[1]
const naturalCompare = (a: string, b: string) => a.localeCompare(b, 'en', { numeric: true })

const screenshotFor = (folder: string) => {
  const found = Object.entries(shots).filter(([p]) => folderOf(p) === folder)
  if (found.length > 1) fail(`app/features/${folder} has more than one screenshot file`)
  return found[0]?.[1]
}

const groupIndex = (id: GroupId) => {
  const i = GROUPS.findIndex((g) => g.id === id)
  if (i < 0) fail(`Unknown feature group "${id}"; the groups are in app/features/groups.ts`)
  return i
}

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

export const FEATURES: readonly Feature[] = Object.entries(metas)
  .map(([path, meta]) => ({ folder: folderOf(path), meta }))
  .sort((a, b) => groupIndex(a.meta.group) - groupIndex(b.meta.group) || naturalCompare(a.folder, b.folder))
  .map(({ folder, meta }, i) => {
    const screenshot = screenshotFor(folder)
    if (screenshot && !meta.screenshotAlt)
      fail(`app/features/${folder} has a screenshot but no screenshotAlt in feature.ts`)
    return { ...meta, slug: folder.replace(/^\d+-/, ''), letter: LETTERS[i], screenshot }
  })

/** The feature with this slug; the build fails on a slug that doesn't exist. */
export function feature(slug: string): Feature {
  const f = FEATURES.find((x) => x.slug === slug)
  if (!f) fail(`No feature "${slug}" in app/features/ (slugs: ${FEATURES.map((x) => x.slug).join(', ')})`)
  return f
}

/** Letters as a range when they run on ("A–E"), else listed ("A, C"). */
export function letterRange(features: readonly Feature[]): string {
  const ls = features.map((f) => f.letter)
  if (ls.length < 2) return ls.join('')
  const contiguous = ls.every((l, i) => !i || LETTERS.indexOf(l) === LETTERS.indexOf(ls[i - 1]) + 1)
  return contiguous ? `${ls[0]}–${ls[ls.length - 1]}` : ls.join(', ')
}

export { GROUPS } from './groups'
export type { Feature } from './types'
