import { NAME_THREAD, NAME_WORKING } from '../content/overview'
import { NAME } from '../site'

/**
 * The name drawn as pen strokes, to sit inside the handwritten working-out.
 * The one place πr² is not set through <Text>: here it should look written.
 */
function HandName() {
  return (
    <svg className="hand-name" role="img" aria-label={NAME} viewBox="0 0 72 40" fill="none">
      <path d="M4 11 C 14 7, 30 9, 43 7" />
      <path d="M15 10 C 15 19, 14 26, 11 33" />
      <path d="M31 9 C 30 19, 31 26, 35 32 C 37 34, 39 33, 41 30" />
      <path d="M49 21 L49 33 M49 25 C 52 20, 56 20, 59 22" />
      <path className="thin" d="M61 9 C 63 4, 70 5, 68 10 C 67 13, 63 15, 61 18 L69 17" />
    </svg>
  )
}

/** A sketched circle of radius r around the agent, as in the margin of a check print. */
function Sketch() {
  return (
    <svg className="name-sketch" aria-hidden="true" viewBox="0 0 140 140" fill="none">
      <path d="M70 12 C 112 10, 132 44, 128 74 C 124 110, 92 130, 64 128 C 30 126, 10 98, 12 68 C 14 36, 40 14, 76 16" />
      <circle className="dot" cx="70" cy="70" r="3" />
      <path d="M70 70 L118 50" />
      <text x="88" y="52">r</text>
      <text className="small" x="48" y="96">agent</text>
    </svg>
  )
}

/** Why it is called πr²: the drafter's working-out, and the pronunciation settled with the checker. */
export default function NameNote() {
  return (
    <div className="name-note">
      <div className="name-thread hand">
        {NAME_THREAD.map((line) => (
          <p key={line.text} className={line.pen}>
            {line.text}
            {line.initials && <span className="initials">{line.initials}</span>}
          </p>
        ))}
      </div>
      <div className="name-working">
        <Sketch />
        <div className="hand">
          <p>{NAME_WORKING.question}</p>
          {NAME_WORKING.steps.map((s) => (
            <p key={s}>{s}</p>
          ))}
          <p>
            {NAME_WORKING.result} <span className="name-box"><HandName /></span> ✓
          </p>
          <p className="name-aside">{NAME_WORKING.aside}</p>
        </div>
      </div>
    </div>
  )
}
