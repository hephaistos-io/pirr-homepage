import { DOWNLOAD_FILE } from '../site'

export const ASSEMBLY: { title: string; text: string; example?: string }[] = [
  { title: 'Download', text: 'Signed and notarized by Apple.', example: DOWNLOAD_FILE },
  {
    title: 'Move it to Applications',
    text: 'Drag πr² from the disk image into Applications and open it. Its icon stays in the menu bar.',
  },
  {
    title: 'Add a project',
    text: 'Give it a name and its repository address. πr² clones it once, and each session works on its own worktree of that clone.',
    example: 'git@github.com:acme/billing-service.git',
  },
  {
    title: 'Give it access',
    text: 'Add a git credential, a token or gh’s login, and an API key or GitHub Copilot login. Both are kept in the Keychain.',
  },
  {
    title: 'Start a session',
    text: 'Pick an agent and a model, optionally name the branch, and write the first prompt. Or use “New session” in Spotlight.',
  },
]

export const BILL_OF_MATERIALS: { part: string; qty: string; required: boolean; note?: string }[] = [
  { part: 'A Mac with Apple silicon', qty: 'Required', required: true },
  { part: 'macOS 26 or later', qty: 'Required', required: true },
  { part: 'git', qty: 'Required', required: true, note: 'Clones each project and its worktrees.' },
  {
    part: 'A model provider',
    qty: 'Required, one of',
    required: true,
    note: 'An Anthropic or OpenRouter API key, or a GitHub Copilot login.',
  },
  { part: 'gh, the GitHub CLI', qty: 'Optional', required: false, note: 'Lets a project use gh’s login instead of a token.' },
]

export const SETTINGS: { label: string; title: string; text: string }[] = [
  {
    label: 'Network',
    title: 'What a session can reach',
    text: 'Only its model and its repository by default. Turn on package registries or the open internet, or list the hosts it may reach.',
  },
  {
    label: 'File access',
    title: 'Its worktree, and nothing else',
    text: 'A session writes only in its worktree and cannot read secrets such as ~/.ssh or the Keychains. If a project needs another folder, such as a shared build cache, allow that path alone.',
  },
  {
    label: 'Protected paths',
    title: 'What a push may not touch',
    text: 'A push that changes these paths is refused before it leaves your Mac. By default .github/workflows/ and .gitlab-ci.yml, since a pushed workflow runs with the repository’s secrets.',
  },
]
