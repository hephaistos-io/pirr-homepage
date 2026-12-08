import { Link } from 'react-router'
import DownloadLink from '../components/DownloadLink'
import NameNote from '../components/NameNote'
import { useReleases } from '../components/ReleaseProvider'
import RevisionCloud from '../components/RevisionCloud'
import SectionHeading from '../components/SectionHeading'
import Text from '../components/Text'
import { CLAIMS, HEADLINE, HEADLINE_ASIDE, HEADLINE_NOTE, STEPS } from '../content/overview'
import { feature } from '../features'
import { title } from '../meta'
import { sheetFor } from '../sheets'
import { NAME } from '../site'
import type { Route } from './+types/home'

export const meta: Route.MetaFunction = () => [
  ...title(),
  { name: 'description', content: `${NAME}: a Mac app that runs coding agents in sandboxes, on their own branches, without waiting for you.` },
]

const PATH = ''

export default function Home() {
  const { sheet, number } = sheetFor(PATH)
  const { latest } = useReleases()
  return (
    <>
      <section className="overview">
        <p className="lbl muted">Drawing {number} · {sheet.drawing}</p>
        <div className="headline">
          <RevisionCloud delta="B">
            <h1>{HEADLINE}</h1>
          </RevisionCloud>
          <p className="hand headline-note" aria-hidden="true">
            {HEADLINE_NOTE.map((line, i) => (
              <span key={i}>{line}</span>
            ))}
          </p>
        </div>
        <p className="hand headline-aside" aria-hidden="true">{HEADLINE_ASIDE}</p>
        <NameNote />

        <ol className="claims">
          {CLAIMS.map((c) => {
            const fs = c.features.map(feature)
            return (
              <li key={c.claim}>
                <div className="claim">
                  <s>{c.claim}</s>
                  {c.note && <span className="hand" aria-hidden="true">{c.note}</span>}
                </div>
                <span className="claim-arrow" aria-hidden="true">→</span>
                <div className="fact">
                  <div>
                    {typeof c.fact === 'string' ? (
                      <p><Text>{c.fact}</Text></p>
                    ) : (
                      <>
                        {c.fact.lead && <p><Text>{c.fact.lead}</Text></p>}
                        {c.fact.points && (
                          <ul>
                            {c.fact.points.map((p) => (
                              <li key={p}><Text>{p}</Text></li>
                            ))}
                          </ul>
                        )}
                      </>
                    )}
                  </div>
                  <Link
                    to={`/features#detail-${fs[0].letter}`}
                    className="lbl detail-tag"
                    aria-label={`Details: ${fs.map((f) => f.title).join(', ')}`}
                  >
                    {fs.map((f) => f.letter).join(' · ')}
                  </Link>
                </div>
              </li>
            )
          })}
        </ol>

        <div className="cta">
          <DownloadLink size="large">Download for Mac</DownloadLink>
          <Link to="/install" className="cap underline-link">How to install</Link>
          <span className="lbl stamp">
            Checked by you
            <br />
            Approved · Rev {latest.version}
          </span>
        </div>
      </section>

      <section className="steps-section" aria-labelledby="how">
        <SectionHeading id="how">How it works</SectionHeading>
        <ol className="steps">
          {STEPS.map(([t, text], i) => (
            <li key={t}>
              <span className="step-number" aria-hidden="true">{i + 1}</span>
              <h3>{t}</h3>
              <p><Text>{text}</Text></p>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}
