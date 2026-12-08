import type { ReactNode } from 'react'
import { Links, Meta, Outlet, Scripts, ScrollRestoration, isRouteErrorResponse } from 'react-router'
import type { Route } from './+types/root'
import { ReleaseProvider } from './components/ReleaseProvider'
import SiteLayout from './components/SiteLayout'
import './app.css'

export const links: Route.LinksFunction = () => [
  { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
  { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
  { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Caveat:wght@500&family=IBM+Plex+Mono&family=IBM+Plex+Sans:wght@400;500&family=Jost:wght@300;400;500&display=swap' },
]

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#0f2d4f" />
        <meta name="theme-color" media="(prefers-color-scheme: light)" content="#f3f6f9" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

export default function App() {
  return (
    <ReleaseProvider>
      <SiteLayout>
        <Outlet />
      </SiteLayout>
    </ReleaseProvider>
  )
}

export function HydrateFallback() {
  return null
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const message = isRouteErrorResponse(error) ? `${error.status} ${error.statusText}` : 'Something went wrong'
  return (
    <SiteLayout>
      <section className="sheet-intro">
        <div className="sheet-intro-text">
          <p className="lbl muted">Error</p>
          <h1>{message}</h1>
        </div>
      </section>
    </SiteLayout>
  )
}
