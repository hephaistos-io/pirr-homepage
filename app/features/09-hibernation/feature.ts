import type { FeatureMeta } from '../types'

export default {
  title: "Hibernation",
  group: 'engineering',
  lede: "A session waiting for you holds nothing.",
  text:
    "When the agent waits for you and nobody is in its chat, the session hibernates: pi and the sandbox stop, and only the worktree and log stay on disk. Ten waiting sessions run no processes. Your next prompt or answer resumes it where it stopped.",
  specs: [
    ["Hibernates", "After 5 idle minutes, or at once when you pause it or quit πr²"],
    ["Wakes on", "Your prompt or answer. One that was working when you quit resumes at the next start"],
    ["After a crash", "Keeps its worktree and branch, and tells you why"],
  ],
} satisfies FeatureMeta
