import type { FeatureMeta } from '../types'

export default {
  title: "Isolated by default",
  group: 'engineering',
  lede: "Nothing to configure for the safe setup.",
  text:
    "Each session runs in a Seatbelt sandbox on its own worktree and branch. It writes nowhere else, cannot read secrets such as ~/.ssh, and reaches only its model and its repository until you allow more.",
  specs: [
    ["Network", "Models only by default. Add package registries, the open internet or listed hosts"],
    ["Disk", "Each project on its own disk image, each session on its own volume with a size limit. At 90 % a session pauses until you free space or let it go on"],
    ["Read-only agents", "An agent without write tools gets a read-only worktree"],
  ],
} satisfies FeatureMeta
