import type { FeatureMeta } from '../types'

export default {
  title: "Context protection",
  group: 'engineering',
  lede: "Tokens go to the work, not to repeats.",
  text:
    "What the agent already handed over stays out of the model’s requests. The session log keeps all of it for you. The same log always builds the same request, so prompt caching holds.",
  specs: [
    ["Left out", "Published report bodies, outdated todo lists, screenshots of older mock revisions"],
    ["Attachments", "Given as paths. A PDF is read a few pages at a time, about 12,000 tokens a call"],
    ["Compaction", "An indicator shows how full the context is. You choose the point where it compacts"],
  ],
} satisfies FeatureMeta
