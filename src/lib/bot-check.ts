// Invisible bot check for the site's three forms: waitlist, contact and coach application.
//
// On the old site 160 of 165 waitlist signups were bots, and the site emailed every one.
// These checks stop that without asking a real person to do anything:
//
// 1. Honeypot. Each form carries a text field that sits off screen, out of the tab order
//    and hidden from screen readers, so a person never sees or fills it. Bots fill every
//    field they find. A filled honeypot is dropped.
// 2. Time trap. The form reports how long it was on screen before the submit. A post
//    faster than MIN_FILL_MS is dropped.
// 3. Name check. A name that looks like random letters is stored, but flagged for review.
//    It never drops a post, because a real person must never be lost silently.
//
// A dropped post gets the same success response a real one gets, and nothing is stored,
// so a bot cannot tell it was caught. A post that arrives without the form's timing (a
// page loaded before this shipped, or a script posting straight to the API) is stored
// and flagged, never dropped.
//
// Pure functions: no React and no Node built-ins, so the forms and the API routes share them.

/** The honeypot's field name. Not `company` or `website`: phone autofill and password
 *  managers fill those, which would drop a real person. Nothing autofills `comment`. */
export const HONEYPOT_FIELD = 'comment'

/** Milliseconds between the form appearing and the submit, sent by the form. */
export const ELAPSED_FIELD = 'elapsedMs'

/** Faster than this is not a person. Even autofill takes three taps (the field, the
 *  suggestion, the submit button), and the form starts the clock at page load when the
 *  person was already typing before the page's script took over. */
export const MIN_FILL_MS = 1000

export type DropReason = 'honeypot' | 'too fast'

export const RANDOM_NAME_FLAG = 'random-letters name'
export const NO_TIMING_FLAG = 'no form timing'

function field(body: unknown, key: string): unknown {
  return body !== null && typeof body === 'object' ? (body as Record<string, unknown>)[key] : undefined
}

function elapsedMs(body: unknown): number | null {
  const ms = field(body, ELAPSED_FIELD)
  return typeof ms === 'number' && Number.isFinite(ms) ? ms : null
}

/** Why this post must be dropped silently, or null when it goes on as normal. */
export function dropReason(body: unknown): DropReason | null {
  const trap = field(body, HONEYPOT_FIELD)
  const filled = typeof trap === 'string' ? trap.trim() !== '' : trap !== undefined && trap !== null
  if (filled) return 'honeypot'

  const ms = elapsedMs(body)
  if (ms !== null && ms < MIN_FILL_MS) return 'too fast'

  return null
}

function caseSwitches(token: string): number {
  let switches = 0
  for (let i = 1; i < token.length; i++) {
    const wasLower = token[i - 1] === token[i - 1].toLowerCase()
    const isLower = token[i] === token[i].toLowerCase()
    if (wasLower !== isLower) switches++
  }
  return switches
}

// y counts as a vowel, so Lynn, Glyn and Rhys are fine.
const VOWELS = new Set('aeiouy')

function longestConsonantRun(token: string): number {
  let run = 0
  let longest = 0
  for (const letter of token.toLowerCase()) {
    run = VOWELS.has(letter) ? 0 : run + 1
    longest = Math.max(longest, run)
  }
  return longest
}

/** True when a name looks like the old bots' random letters: a token of 8+ letters with
 *  4+ case switches (xKqZpTwRmN...), or a run of 5+ consonants. McDonald, Schwartz,
 *  Strzelecki and DeAndre pass. Some real names trip it (Nietzsche), so it only flags. */
export function looksRandom(name: string | null | undefined): boolean {
  for (const token of (name ?? '').match(/[A-Za-z]+/g) ?? []) {
    if (token.length >= 8 && caseSwitches(token) >= 4) return true
    if (longestConsonantRun(token) >= 5) return true
  }
  return false
}

/** Reasons a stored post should be reviewed by a person. Empty when it looks fine. */
export function reviewFlags(body: unknown, name: string | null | undefined): string[] {
  const flags: string[] = []
  if (looksRandom(name)) flags.push(RANDOM_NAME_FLAG)
  if (elapsedMs(body) === null) flags.push(NO_TIMING_FLAG)
  return flags
}

/** How a flagged row is labelled where people read it, e.g. "flagged: random-letters name". */
export function flagLabel(flags: string[]): string {
  return `flagged: ${flags.join(', ')}`
}
