import { type RouteConfig, index, route } from '@react-router/dev/routes'
import { SHEETS } from './sheets'

// One route per sheet (app/sheets.ts), then the catch-all 404.
export default [
  ...SHEETS.map((s) => (s.path ? route(s.path, s.file) : index(s.file))),
  route('*', 'routes/not-found.tsx'),
] satisfies RouteConfig
