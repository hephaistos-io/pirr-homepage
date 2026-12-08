import { createContext, type ReactNode, useContext, useEffect, useState } from 'react'
import { BUILT, BUILT_ON, isManifest, releasesFrom, type Releases } from '../release'
import { MANIFEST_URL } from '../site'

/**
 * 'built': the copy from the build, before the visit-time read has answered
 * (and in the prerendered HTML). 'live': read on this visit. 'stale': the read
 * failed, so the build's copy is shown and may be out of date.
 */
export type ReleaseStatus = 'built' | 'live' | 'stale'
type Value = Releases & { status: ReleaseStatus; builtOn: string }

const Context = createContext<Value>({ ...BUILT, status: 'built', builtOn: BUILT_ON })

export function ReleaseProvider({ children }: { children: ReactNode }) {
  const [value, setValue] = useState<Value>({ ...BUILT, status: 'built', builtOn: BUILT_ON })
  useEffect(() => {
    let gone = false
    const abort = new AbortController()
    const timeout = setTimeout(() => abort.abort(), 8000)
    fetch(MANIFEST_URL, { signal: abort.signal, cache: 'no-cache' })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((m: unknown) => {
        if (!isManifest(m)) throw new Error('not a release manifest')
        if (!gone) setValue({ ...releasesFrom(m), status: 'live', builtOn: BUILT_ON })
      })
      .catch(() => {
        if (!gone) setValue((v) => ({ ...v, status: 'stale' }))
      })
      .finally(() => clearTimeout(timeout))
    return () => {
      gone = true
      clearTimeout(timeout)
      abort.abort()
    }
  }, [])
  return <Context.Provider value={value}>{children}</Context.Provider>
}

export const useReleases = () => useContext(Context)

/** Said wherever release data is shown, when this visit could not read the manifest. */
export function StaleNote({ className = '' }: { className?: string }) {
  const { status, builtOn } = useReleases()
  if (status !== 'stale') return null
  return (
    <p className={`stale-note small ${className}`} role="status">
      Couldn’t check for newer releases. Shown as of {builtOn}; may be out of date.
    </p>
  )
}
