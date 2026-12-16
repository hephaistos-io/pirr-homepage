import type { FeatureMeta } from '../types'

export default {
  title: "Sessions you share",
  group: 'agent',
  lede: "Bring people into a session, not onto your screen.",
  text:
    "Share a session and send the link. Each person joins from their own πr², and you let them in with the six-digit code their Mac shows them, read out on the call. They see the conversation, the questions, the todo list, the reports and the mocks, and they prompt, answer and note mocks under their own name. The session keeps running on your Mac.",
  specs: [
    ["Guests", "Up to 10 at a time. Never the session’s settings, project, workspace or keys"],
    ["Relay", "End-to-end encrypted: it passes on frames it cannot read. Keys live in memory, new for each share"],
    ["Owner", "Turns people away, removes them, resets the link or stops sharing"],
    ["Availability", "Preview: turn on Shared sessions in Settings, on both Macs"],
  ],
  screenshotAlt: "A session's Share dialog with its link, a guest asking to join and the field for the code they read out",
} satisfies FeatureMeta
