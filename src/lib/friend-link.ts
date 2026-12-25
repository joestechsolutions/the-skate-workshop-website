// A friend's link from the app: https://theskateworkshop.app/friend?k=<code>. The app makes it when a skater invites a
// friend to a game of SKATE (its src/features/game-of-skate/link-screens.tsx). The code is the server's: a random uuid
// without its dashes. Whoever opens it first in the app is the only one who can answer it, so this page asks the server
// nothing and shows the code to nobody.
const CODE = /^[0-9a-f]{32}$/i

/** The address that opens the app on this link, or null for anything that is not a whole code. Never echoes the input. */
export function friendDeepLink(k: unknown): string | null {
  return typeof k === 'string' && CODE.test(k) ? `skateworkshop://friend?k=${k}` : null
}
