import DownloadLink from '../components/DownloadLink'
import { StaleNote, useReleases } from '../components/ReleaseProvider'
import SectionHeading from '../components/SectionHeading'
import SheetIntro from '../components/SheetIntro'
import Text from '../components/Text'
import { title } from '../meta'
import { NAME } from '../site'
import type { Route } from './+types/release-notes'

export const meta: Route.MetaFunction = () => [
  ...title('Release notes'),
  { name: 'description', content: `What changed in each version of ${NAME}.` },
]

export default function ReleaseNotes() {
  const { all: RELEASES, latest: LATEST } = useReleases()
  return (
    <>
      <SheetIntro
        path="release-notes"
        title="Release notes"
        aside={
          <div className="latest">
            <p className="lbl muted">Latest revision</p>
            <p className="latest-rev">
              <span>{LATEST.version}</span>
              <time className="lbl" dateTime={LATEST.date}>{LATEST.date}</time>
            </p>
            <StaleNote />
            <DownloadLink>Download for Mac</DownloadLink>
            <p className="small muted">
              Already installed? <span className="wm">{NAME}</span> updates itself, or use Check for Updates… in the{' '}
              <span className="wm">{NAME}</span> menu.
            </p>
          </div>
        }
      >
        What changed in each version of <span className="wm">{NAME}</span>, newest first.
      </SheetIntro>

      <section className="sheet-section" aria-labelledby="revisions">
        <SectionHeading id="revisions" note={`${RELEASES.length} revision${RELEASES.length === 1 ? '' : 's'}`}>
          Revision table
        </SectionHeading>
        <div className="table-scroll">
          <table className="revisions">
            <thead className="lbl">
              <tr>
                <th scope="col">Rev</th>
                <th scope="col">Date</th>
                <th scope="col">Description</th>
              </tr>
            </thead>
            <tbody>
              {RELEASES.map((r, i) => (
                <tr key={r.version} id={`v${r.version}`}>
                  <th scope="row">{r.version}</th>
                  <td className="lbl"><time dateTime={r.date}>{r.date}</time></td>
                  <td>
                    <details open={i === 0}>
                      <summary>
                        <span className="lbl muted">{r.summary}</span>
                        <span className="cap toggle" aria-hidden="true" />
                      </summary>
                      <div className="notes">
                        {r.sections.map((s, j) => (
                          <section key={j}>
                            {s.kind && <h3 className="let muted">{s.kind}</h3>}
                            <ul className={s.kind ? 'dashed' : 'plain'}>
                              {s.items.map((item, k) => (
                                <li key={k}><Text>{item}</Text></li>
                              ))}
                            </ul>
                          </section>
                        ))}
                      </div>
                    </details>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  )
}
