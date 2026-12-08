import type { ReactNode } from 'react'

/** A section title on a sheet: lettered heading, dotted leader, a note on the right. */
export default function SectionHeading({ id, children, note }: { id: string; children: ReactNode; note?: ReactNode }) {
  return (
    <div className="section-heading">
      <h2 id={id} className="let">{children}</h2>
      <span className="leader" aria-hidden="true" />
      {note && <span className="lbl muted">{note}</span>}
    </div>
  )
}
