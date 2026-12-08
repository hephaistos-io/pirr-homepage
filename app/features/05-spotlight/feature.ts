import type { FeatureMeta } from '../types'

export default {
  title: "New session from Spotlight",
  group: 'agent',
  lede: "Press ⌘Space, type the task, keep going.",
  text:
    "Pick a project, type the first prompt and optionally an agent. πr² opens on the session’s chat with the agent already at work, and starts itself first if it was closed.",
  specs: [
    ["Agent", "The one you pick, or the built-in implement agent"],
    ["Model", "The agent’s default, or the project’s most recent"],
    ["Requires", "macOS 26"],
  ],
  // Shown once this folder has a screenshot.png (or .jpg, .webp, .avif).
  screenshotAlt: "The New session action in Spotlight",
} satisfies FeatureMeta
