import type { ReactNode } from 'react'
import { NavLink } from 'react-router'

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="shell">
      <header className="header">
        <NavLink to="/" className="brand" aria-label="Home">
          pirr
        </NavLink>
        <nav className="nav">
          <NavLink to="/" end>Home</NavLink>
        </nav>
      </header>
      <main className="main">{children}</main>
      <footer className="footer mono">
        <span>pirr</span>
      </footer>
    </div>
  )
}
