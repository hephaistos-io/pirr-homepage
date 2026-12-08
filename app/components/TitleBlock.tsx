import { LATEST } from '../release'
import { SHEETS } from '../sheets'
import { BUILT_ON, MAKER, NAME } from '../site'
import Logo from './Logo'

/**
 * The title block in the corner of every sheet. Rev and date are the current
 * release's; the sheet number is the page's place in app/sheets.ts.
 */
export default function TitleBlock({ drawing, number }: { drawing: string; number?: number }) {
  return (
    <section className="title-block" aria-label="Title block">
      <dl className="lbl">
        <div className="tb-title">
          <dt>Title</dt>
          <dd>
            <Logo size={22} />
            <span className="wm">{NAME}</span>
            <span className="tb-drawing">· {drawing}</span>
          </dd>
        </div>
        <div>
          <dt>Rev</dt>
          <dd>{LATEST.version}</dd>
        </div>
        <div>
          <dt>Date</dt>
          <dd><time dateTime={LATEST.date}>{LATEST.date}</time></dd>
        </div>
        <div>
          <dt>Sheet</dt>
          <dd>{number ?? '—'} of {SHEETS.length}</dd>
        </div>
        <div className="tb-wide">
          <dt>Drawn by</dt>
          <dd><a href={MAKER.url}>{MAKER.name}</a></dd>
        </div>
        <div>
          <dt>Built on</dt>
          <dd><a href={BUILT_ON.url}>{BUILT_ON.name}</a></dd>
        </div>
      </dl>
    </section>
  )
}
