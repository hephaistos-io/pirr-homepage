import type { FeatureMeta } from '../types'

export default {
  title: "Keys outside the sandbox",
  group: 'engineering',
  lede: "The agent never holds a key.",
  text:
    "Model calls go through πr²’s gateway and git through its proxy. Each adds the key or credential from the Keychain on the way out. The session holds only an address and a token that ends with it.",
  specs: [
    ["Push", "Only the session’s own branch"],
    ["Protected paths", "A push touching .github/workflows/ is refused before it leaves your Mac"],
  ],
} satisfies FeatureMeta
