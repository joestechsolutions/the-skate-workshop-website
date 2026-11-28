// How many pass code tries are let through (the download page). Two counters from Cloudflare's rate limiting, set
// in wrangler.jsonc: a small one per visitor, so one person cannot hammer the check, and one for everybody together,
// so many machines guessing in parallel cannot either. A short wait after a wrong code does not do that on its own:
// guesses sent side by side all wait at the same time.
//
// The counters are approximate (Cloudflare counts per location and catches up in the background: on the live site
// the per-visitor one began to refuse after about twenty quick tries, not exactly five).
//
// HOW MUCH THIS HOLDS, plainly. The owner asked for the code to be an 8-digit number like the app's sign-in code
// (2026-11-28): 100 million possibilities, far fewer than a code of letters and digits. So the shared limit is kept
// small: 20 tries a minute for everybody together is under 30,000 a day in one Cloudflare location, which puts an
// even chance of a lucky guess years away from one region. Someone spreading guesses over many regions at once gets
// that many times more, so weeks of sustained effort, not years. What a lucky guess wins is the install link of a
// test build; inside the app a stranger still sees nothing of a crew until a coach says yes. If that is ever not
// enough: a longer number, or one code per invited person with a strict count kept in a database.
// The small shared limit has a price: a few machines sending wrong codes can keep invited people out for as long
// as they keep at it. For a page a dozen invited people use once, that is the better side to err on.

export type Counter = { limit(options: { key: string }): Promise<{ success: boolean }> }
export type Counters = { DOWNLOAD_TRIES_PER_VISITOR?: Counter; DOWNLOAD_TRIES_ALL?: Counter }

/**
 * True when this try must be refused before the code is even looked at. Every try counts, right or wrong.
 * A counter that is not there (a local run, a test) lets the try through; a counter that fails refuses it.
 */
export async function tooManyTries(counters: Counters, visitor: string): Promise<boolean> {
  try {
    // The visitor's own counter first: someone over their own limit is refused here and never uses up a try of the
    // shared counter, so one machine hammering the check cannot lock everybody else out.
    const one = counters.DOWNLOAD_TRIES_PER_VISITOR ? await counters.DOWNLOAD_TRIES_PER_VISITOR.limit({ key: visitor || 'unknown' }) : { success: true }
    if (!one.success) return true
    const all = counters.DOWNLOAD_TRIES_ALL ? await counters.DOWNLOAD_TRIES_ALL.limit({ key: 'all' }) : { success: true }
    return !all.success
  } catch {
    return true
  }
}
