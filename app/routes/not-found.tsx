import { Link } from 'react-router'
import { title } from '../meta'
import { SHEETS, sheetHref } from '../sheets'
import type { Route } from './+types/not-found'

export const meta: Route.MetaFunction = () => title('Not found')

export default function NotFound() {
  return (
    <section className="sheet-intro not-found">
      <div className="sheet-intro-text">
        <p className="lbl muted">404 · Sheet not in the set</p>
        <h1>This page isn’t drawn yet.</h1>
        <p className="lead">Nothing is at this address. These are the sheets.</p>
        <ol className="drawing-list">
          {SHEETS.map((s, i) => (
            <li key={s.path}>
              <span className="lbl muted">Sheet {i + 1}</span>
              <Link to={sheetHref(s)}>{s.label}</Link>
              <span className="lbl muted">{s.drawing}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
