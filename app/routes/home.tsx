import type { Route } from './+types/home'

export const meta: Route.MetaFunction = () => [{ title: 'pirr' }]

export default function Home() {
  return (
    <section className="page">
      <h2>pirr</h2>
      <p className="muted">Placeholder — redesign pending.</p>
    </section>
  )
}
