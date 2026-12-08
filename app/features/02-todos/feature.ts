import type { FeatureMeta } from '../types'

export default {
  title: "A plan you both edit",
  group: 'agent',
  lede: "The todo list is shared, not shown.",
  text:
    "The agent keeps its plan as a todo list. You can add, reword or drop items and change their status. The agent works from the list as you left it.",
  specs: [
    ["Context", "Only the newest list goes to the model"],
    ["Filter", "By status, what is left first"],
  ],
  // Shown once this folder has a screenshot.png (or .jpg, .webp, .avif).
  screenshotAlt: "A session’s Todos tab, filtered to what is left",
} satisfies FeatureMeta
