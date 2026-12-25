// A friend's link from the app: https://theskateworkshop.app/friend?k=<code>. The app makes it when a skater invites a
// friend to a game of SKATE (its src/features/game-of-skate/link-screens.tsx). The code is the server's: a random uuid
// without its dashes. Whoever opens it first in the app is the only one who can answer it, so this page asks the server
// nothing and shows the code to nobody.
import { PLAY_STORE_URL } from './stores'

const CODE = /^[0-9a-f]{32}$/i
/** The app's scheme and its Android package (the app's app.json). */
const SCHEME = 'skateworkshop'
const PACKAGE = 'com.theskateworkshop.v3'

/**
 * The address that opens the app on this link, or null for anything that is not a whole code. Never echoes the input.
 *
 * Any app may claim a scheme and catch what is sent to it. On Android the address therefore names our package: the
 * browser hands it to that app or to none, and then opens Google Play, without the code
 * (https://developer.chrome.com/docs/android/intents). An iPhone has no such address; there the scheme stays until the
 * app is built with verified links (the app's docs/runbook.md, "Friend links").
 */
export function friendDeepLink(k: unknown, userAgent: string | null): string | null {
  if (typeof k !== 'string' || !CODE.test(k)) return null
  if (!/android/i.test(userAgent ?? '')) return `${SCHEME}://friend?k=${k}`
  const fallback = PLAY_STORE_URL ? `S.browser_fallback_url=${encodeURIComponent(PLAY_STORE_URL)};` : ''
  return `intent://friend?k=${k}#Intent;scheme=${SCHEME};package=${PACKAGE};${fallback}end`
}
