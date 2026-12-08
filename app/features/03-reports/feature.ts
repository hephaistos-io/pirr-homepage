import type { FeatureMeta } from '../types'

export default {
  title: "Reports, managed",
  group: 'agent',
  lede: "Plans and reviews as documents, not chat scrollback.",
  text:
    "The agent publishes Markdown with Mermaid diagrams and Vega-Lite charts. A block that doesn’t render fails the publish, so the agent fixes it. Each edit is a revision: compare two, or export one as a standalone page.",
  specs: [
    ["Charts", "Up to 10,000 rows the agent computed or downloaded"],
    ["Edits", "Exact passages replaced, not the whole report rewritten"],
    ["Context", "Once published, the body is not sent to the model again. The agent reads a report back when it needs it"],
  ],
  // Shown once this folder has a screenshot.png (or .jpg, .webp, .avif).
  screenshotAlt: "A report with a Vega-Lite chart",
} satisfies FeatureMeta
