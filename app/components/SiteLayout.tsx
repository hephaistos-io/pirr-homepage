import type { ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { SHEETS, sheetHref } from '../sheets'
import { NAME } from '../site'
import DownloadLink from './DownloadLink'
import Logo from './Logo'
import TitleBlock from './TitleBlock'

const COLUMNS = ['8', '7', '6', '5', '4', '3', '2', '1']
/** Spreadsheet-style letters: 0 → A, 25 → Z, 26 → AA, 27 → AB … */
function rowLetter(n: number): string {
  let s = ''
  for (n += 1; n > 0; n = Math.floor((n - 1) / 26)) s = String.fromCharCode(65 + ((n - 1) % 26)) + s
  return s
}

/**
 * Row zones have a fixed pitch (--zone-pitch), counted A, B, … upward from the
 * bottom edge, so a taller page shows more rows rather than taller ones. Enough
 * are rendered for any page; the zone clips the ones past the top edge.
 */
const ROWS = Array.from({ length: 104 }, (_, i) => rowLetter(i))

function Zones({ edge, marks }: { edge: string; marks: string[] }) {
  return (
    <div className={`zone zone-${edge}`} aria-hidden="true">
      {marks.map((m) => (
        <span key={m}>{m}</span>
      ))}
    </div>
  )
}

/** The drawing sheet around every page: zone marks, border, header, title block. */
export default function SiteLayout({ children }: { children: ReactNode }) {
  const path = useLocation().pathname.replace(/^\/+|\/+$/g, '')
  const i = SHEETS.findIndex((s) => s.path === path)
  const drawing = i < 0 ? 'Not in the set' : SHEETS[i].drawing

  return (
    <div className="sheet">
      <Zones edge="top" marks={COLUMNS} />
      <Zones edge="bottom" marks={COLUMNS} />
      <Zones edge="left" marks={ROWS} />
      <Zones edge="right" marks={ROWS} />
      <div className="sheet-inner">
        <header className="site-header">
          <Link to="/" className="brand">
            <Logo />
            <span className="wm">{NAME}</span>
          </Link>
          <nav aria-label="Main">
            {SHEETS.map((s) => (
              <NavLink key={s.path} to={sheetHref(s)} end className="cap">
                {s.label}
              </NavLink>
            ))}
            <DownloadLink size="small" />
          </nav>
        </header>
        <main>
          {children}
          <TitleBlock drawing={drawing} number={i < 0 ? undefined : i + 1} />
        </main>
      </div>
    </div>
  )
}
