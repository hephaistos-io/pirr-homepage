import { Fragment } from 'react'
import { NAME } from '../site'

/** Plain text in which every "πr²" is set as the wordmark. */
export default function Text({ children }: { children: string }) {
  const parts = children.split(NAME)
  return (
    <>
      {parts.map((part, i) => (
        <Fragment key={i}>
          {i > 0 && <span className="wm">{NAME}</span>}
          {part}
        </Fragment>
      ))}
    </>
  )
}
