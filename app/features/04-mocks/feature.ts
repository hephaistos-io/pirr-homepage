import type { FeatureMeta } from '../types'

export default {
  title: "Mocks it can see",
  group: 'agent',
  lede: "The agent drafts a screen and looks at it.",
  text:
    "A mock is one HTML file with the repository’s own stylesheets, fonts and images, and scripts for its buttons, menus and dialogs. The agent gets screenshots of each revision at desktop and phone width. You click through it, mark elements, note each one and send the notes together.",
  specs: [
    ["Scripts", "Inline only, run apart from πr² and your session"],
    ["Network", "None: a mock that loads anything from outside is refused"],
    ["Context", "Screenshots of the newest revision only"],
  ],
  // Shown once this folder has a screenshot.png (or .jpg, .webp, .avif).
  screenshotAlt: "A mock at phone width with two elements annotated",
} satisfies FeatureMeta
