import type { ReactNode } from 'react'
import { sheetFor } from '../sheets'

/** Top of a sheet: "Drawing n · <drawing>", the page title and its lead paragraph. */
export default function SheetIntro({ path, title, children, aside }: { path: string; title: string; children: ReactNode; aside?: ReactNode }) {
  const { sheet, number } = sheetFor(path)
  return (
    <section className="sheet-intro">
      <div className="sheet-intro-text">
        <p className="lbl muted">Drawing {number} · {sheet.drawing}</p>
        <h1>{title}</h1>
        <p className="lead">{children}</p>
      </div>
      {aside}
    </section>
  )
}
