/**
 * The drawing set: every page of the site, in order. The sheet number
 * ("Sheet 2 of 4"), the drawing number on each page, the header navigation,
 * the 404 page's list and the routes all come from this list. To add a page,
 * add it here and create its route file; nothing else is numbered by hand.
 *
 * Plain TypeScript (no Vite-only APIs): app/routes.ts imports it too.
 */
export type Sheet = {
  /** URL path, relative to the site root; '' is the home page. */
  path: string
  /** Navigation label. */
  label: string
  /** Drawing title, as on a drawing sheet's title block. */
  drawing: string
  /** Route module, relative to app/. */
  file: string
}

export const SHEETS: readonly Sheet[] = [
  { path: '', label: 'Overview', drawing: 'General arrangement', file: 'routes/home.tsx' },
  { path: 'features', label: 'Features', drawing: 'Details', file: 'routes/features.tsx' },
  { path: 'release-notes', label: 'Release notes', drawing: 'Revisions', file: 'routes/release-notes.tsx' },
  { path: 'install', label: 'Install', drawing: 'Assembly', file: 'routes/install.tsx' },
]

/** The sheet with this path, and its 1-based number in the set. */
export function sheetFor(path: string): { sheet: Sheet; number: number } {
  const i = SHEETS.findIndex((s) => s.path === path)
  if (i < 0) throw new Error(`No sheet with path "${path}" in app/sheets.ts`)
  return { sheet: SHEETS[i], number: i + 1 }
}

/** Router path for a sheet ("/features"). */
export const sheetHref = (sheet: Sheet) => `/${sheet.path}`
