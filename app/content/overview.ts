/**
 * The Overview sheet's claims, struck through and corrected. `features` are
 * folder slugs from app/features/; their letters are looked up at build time,
 * so renumbering the features never breaks these links.
 */
export type Claim = {
  /** The cliché, struck through. */
  claim: string
  /** Handwritten margin note beside it. */
  note?: string
  /** What πr² does instead: a sentence, or a heading plus bullets. */
  fact: { lead?: string; points?: string[] } | string
  features: string[]
}

export const HEADLINE = 'Agents that don’t wait for you.'
export const HEADLINE_NOTE = ['the rest of the page', 'was all adjectives.', 'fixed below ↓']
export const HEADLINE_ASIDE = '↑ and not because you clicked “allow all”.'

export const CLAIMS: Claim[] = [
  {
    claim: 'YOLO mode: auto-approve everything.',
    note: 'bold. also no.',
    fact: {
      lead: 'Not YOLO. Unblocked.',
      points: [
        'No permission pop-ups to click through: the sandbox decides what a session can touch.',
        'What only you can decide, the agent asks, then works on what doesn’t depend on it.',
      ],
    },
    features: ['questions', 'isolation'],
  },
  {
    claim: 'Enterprise-grade security.',
    note: 'how?',
    fact: 'API keys stay in the Keychain. The gateway and git proxy add them to each call on the way out, where the agent never sees them.',
    features: ['keys'],
  },
  {
    claim: 'Smart context management.',
    note: 'which parts?',
    fact: {
      points: [
        'Published reports and outdated todo lists leave the model’s requests.',
        'Only the newest mock’s screenshots are sent.',
        'Attachments arrive as paths: a PDF is read a few pages at a time.',
        'You see how full the context is, and choose where it compacts.',
      ],
    },
    features: ['context'],
  },
  {
    claim: 'Seamless collaboration with AI.',
    note: 'means what?',
    fact: {
      points: [
        '⌘Space, type the task: a new session from Spotlight.',
        'A shared todo list instead of back-and-forth: edit the plan, the agent follows it.',
      ],
    },
    features: ['spotlight', 'todos'],
  },
  {
    claim: 'Real-time multiplayer.',
    note: 'so, screen sharing?',
    fact: {
      lead: 'Share the session, not your screen.',
      points: [
        'Send a link; each person joins from their own πr². You let them in with the code they read out.',
        'They prompt, answer questions and note mocks under their own name. The workspace and keys stay on your Mac.',
        'The relay passes on frames it cannot read: end-to-end encrypted.',
      ],
    },
    features: ['sharing'],
  },
  {
    claim: 'Runs agents in parallel, at scale.',
    fact: 'Ten agents, ten sandboxes, ten branches. None can touch your checkout, your keys or each other, or fill your disk. Idle ones hibernate and run nothing.',
    features: ['isolation', 'hibernation'],
  },
]

export const STEPS: [title: string, text: string][] = [
  ['Add a project', 'Give πr² a repository address, a git credential, and an API key or GitHub Copilot login.'],
  ['Start a session', 'Pick an agent and a model and write the first prompt. The session gets its own branch.'],
  ['Answer its questions', 'You get a notification for each question. Answer them together and the agent carries on.'],
  ['Push the branch', 'Read its reports, review its commits and push the branch.'],
]

/**
 * The red-pen working-out under the headline that explains the name. The last
 * working line ends in the drawn πr² (`<HandName>`), so it is not written here.
 */
export const NAME_WORKING = {
  question: 'why this name?',
  steps: ['agent lives in a circle', 'reach = r'],
  result: 'worst case =',
  aside: '(+ it runs on pi. two jokes, one name.)',
}

/** The drafter (red) and the checker (grey) settle the pronunciation. */
export const NAME_THREAD: { pen: 'drafter' | 'checker'; text: string; initials?: string }[] = [
  { pen: 'drafter', text: 'it’s pronounced pi-r-squared.' },
  { pen: 'checker', text: '— nobody says that. it’s “pirr”.' },
  { pen: 'drafter', text: 'fine. both.', initials: 'chk ✓' },
]
