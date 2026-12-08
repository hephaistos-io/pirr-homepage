import { NAME } from './site'

export const title = (page?: string) => [{ title: page ? `${NAME} — ${page}` : NAME }]
