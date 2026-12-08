import { Link } from 'react-router'
import DownloadLink from '../components/DownloadLink'
import SectionHeading from '../components/SectionHeading'
import SheetIntro from '../components/SheetIntro'
import Text from '../components/Text'
import { ASSEMBLY, BILL_OF_MATERIALS, SETTINGS } from '../content/install'
import { title } from '../meta'
import { DOWNLOAD_FILE, NAME } from '../site'
import type { Route } from './+types/install'

export const meta: Route.MetaFunction = () => [
  ...title('Install'),
  { name: 'description', content: `Install ${NAME} and start your first session.` },
]

const WORDS = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten']

export default function Install() {
  const count = WORDS[ASSEMBLY.length] ?? String(ASSEMBLY.length)
  return (
    <>
      <SheetIntro path="install" title="Install">
        {count} steps from download to your first session.
      </SheetIntro>

      <div className="install-grid">
        <section aria-labelledby="assembly">
          <SectionHeading id="assembly" note={`${ASSEMBLY.length} steps`}>Assembly</SectionHeading>
          <ol className="assembly">
            {ASSEMBLY.map((s, i) => (
              <li key={s.title}>
                <span className="step-number" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p><Text>{s.text}</Text></p>
                  {s.example && <p className="lbl example">{s.example}</p>}
                </div>
              </li>
            ))}
          </ol>
          <DownloadLink size="large">Download {DOWNLOAD_FILE}</DownloadLink>
        </section>

        <section aria-labelledby="bom">
          <SectionHeading id="bom">Bill of materials</SectionHeading>
          <table className="bom">
            <tbody>
              {BILL_OF_MATERIALS.map((b) => (
                <tr key={b.part}>
                  <th scope="row">{b.part}</th>
                  <td>
                    <span className={`lbl qty${b.required ? ' required' : ''}`}>{b.qty}</span>
                    {b.note}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>

      <section className="sheet-section" aria-labelledby="settings">
        <SectionHeading id="settings" note="Project page">Per project, worth setting</SectionHeading>
        <div className="settings">
          {SETTINGS.map((s) => (
            <div key={s.label}>
              <p className="lbl muted">{s.label}</p>
              <h3>{s.title}</h3>
              <p><Text>{s.text}</Text></p>
            </div>
          ))}
        </div>
      </section>

      <section className="sheet-section after-install">
        <div>
          <SectionHeading id="updates">Updates</SectionHeading>
          <p>
            <span className="wm">{NAME}</span> checks for updates and asks before it restarts. Afterwards it shows what
            changed. All notes are in the <span className="wm">{NAME}</span> menu and on the{' '}
            <Link to="/release-notes">release notes</Link> sheet.
          </p>
        </div>
        <div>
          <SectionHeading id="data">Where your data is</SectionHeading>
          <p>
            Sessions, worktrees and settings are in <code>~/Library/Application Support/pirr/</code>. Keys and git
            credentials are in the macOS Keychain.
          </p>
        </div>
      </section>
    </>
  )
}
