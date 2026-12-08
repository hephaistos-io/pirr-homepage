import type { FeatureMeta } from '../types'

export default {
  title: "Mocks it can see",
  group: 'agent',
  lede: "The agent drafts a screen and looks at it.",
  text:
    "A mock is static HTML with the repository’s own stylesheets, fonts and images. The agent gets screenshots of each revision at desktop and phone width. You mark elements, note each one and send the notes together.",
  specs: [
    ["Rendering", "No scripts or network: a mock with either is refused"],
    ["Context", "Screenshots of the newest revision only"],
  ],
  // Shown once this folder has a screenshot.png (or .jpg, .webp, .avif).
  screenshotAlt: "A mock at phone width with two elements annotated",
} satisfies FeatureMeta
