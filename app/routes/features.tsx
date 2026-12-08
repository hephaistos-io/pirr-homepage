import SectionHeading from '../components/SectionHeading'
import SheetIntro from '../components/SheetIntro'
import Text from '../components/Text'
import { ALSO } from '../features/also'
import { FEATURES, GROUPS, letterRange, type Feature } from '../features'
import { title } from '../meta'
import { NAME } from '../site'
import type { Route } from './+types/features'

export const meta: Route.MetaFunction = () => [
  ...title('What’s different'),
  { name: 'description', content: `What ${NAME} does that other agent harnesses don’t.` },
]

function Card({ f }: { f: Feature }) {
  return (
    <article id={`detail-${f.letter}`} className="detail">
      <header>
        <span className="detail-letter" aria-hidden="true">{f.letter}</span>
        <h3>{f.title}</h3>
        <span className="leader" aria-hidden="true" />
        <span className="lbl muted">Detail {f.letter}</span>
      </header>
      <p className="detail-lede"><Text>{f.lede}</Text></p>
      {f.screenshot ? (
        <img
          className="detail-shot"
          src={f.screenshot.src}
          width={f.screenshot.width}
          height={f.screenshot.height}
          alt={f.screenshotAlt}
          loading="lazy"
        />
      ) : (
        // Until the folder has a screenshot.* file: a frame saying what goes here.
        <div className="detail-shot shot-placeholder" role="img" aria-label={`Screenshot to come: ${f.screenshotAlt ?? f.title}`}>
          <span className="lbl muted">
            [Screenshot]
            <br />
            {f.screenshotAlt ?? f.title}
          </span>
        </div>
      )}
      <p><Text>{f.text}</Text></p>
      <dl className="specs">
        {f.specs.map(([k, v]) => (
          <div key={k}>
            <dt className="lbl">{k}</dt>
            <dd><Text>{v}</Text></dd>
          </div>
        ))}
      </dl>
    </article>
  )
}

export default function Features() {
  return (
    <>
      <SheetIntro
        path="features"
        title="What’s different"
        aside={
          <nav className="detail-index" aria-label="Details on this sheet">
            {FEATURES.map((f) => (
              <a key={f.slug} href={`#detail-${f.letter}`}>
                <span aria-hidden="true">{f.letter}</span>
                {f.title}
              </a>
            ))}
          </nav>
        }
      >
        Every harness has a chat and sessions. This is what <span className="wm">{NAME}</span> does differently.
      </SheetIntro>

      {GROUPS.map((g) => {
        const fs = FEATURES.filter((f) => f.group === g.id)
        if (!fs.length) return null
        return (
          <section key={g.id} className="sheet-section" aria-labelledby={`group-${g.id}`}>
            <SectionHeading id={`group-${g.id}`} note={`Detail${fs.length > 1 ? 's' : ''} ${letterRange(fs)}`}>
              {g.title}
            </SectionHeading>
            <div className="details">
              {fs.map((f) => (
                <Card key={f.slug} f={f} />
              ))}
            </div>
          </section>
        )
      })}

      <section className="sheet-section" aria-labelledby="also">
        <SectionHeading id="also">Also in the box</SectionHeading>
        <ul className="also">
          {ALSO.map(([k, v]) => (
            <li key={k}>
              <span className="cap">{k}</span>
              <span><Text>{v}</Text></span>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
