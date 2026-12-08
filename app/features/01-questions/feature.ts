import type { FeatureMeta } from '../types'

export default {
  title: "Questions that don’t block",
  group: 'agent',
  lede: "The agent asks, then keeps working.",
  text:
    "The agent queues a question and works on what doesn’t depend on it. Each question says what each option leads to and which one the agent recommends. Answer when it suits you. After the last answer, the agent continues.",
  specs: [
    ["While waiting", "The agent can withdraw or amend a question, and says why"],
    ["Notifications", "One per question, none while you are in that chat"],
  ],
  // Shown once this folder has a screenshot.png (or .jpg, .webp, .avif).
  screenshotAlt: "The Questions page: open questions of every session, grouped by project",
} satisfies FeatureMeta
