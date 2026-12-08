/** The sections of the Features sheet, in order. A feature names one in `group`. */
export const GROUPS = [
  { id: 'agent', title: 'Working with the agent' },
  { id: 'engineering', title: 'Engineered underneath' },
] as const

export type GroupId = (typeof GROUPS)[number]['id']
