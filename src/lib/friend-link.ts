// A friend's link from the app: https://theskateworkshop.app/friend?k=<code>. The app makes it when a skater invites a
// friend to a game of SKATE (its src/features/game-of-skate/link-screens.tsx). The code is the server's: a random uuid
// without its dashes. Whoever opens it first in the app is the only one who can answer it, so this page asks the server
// nothing and shows the code to nobody.
import { PLAY_STORE_URL } from './stores'

const CODE = /^[0-9a-f]{32}$/i
/** The app's scheme and its Android package (the app's app.json). */
const SCHEME = 'skateworkshop'
const PACKAGE = 'com.theskateworkshop.v3'

/** The code of a whole link, or null. Never echoes anything else. */
export const friendCode = (k: unknown): string | null => (typeof k === 'string' && CODE.test(k) ? k : null)

/**
 * The bare scheme. Any app may claim one and be handed the code, so it is for iPhones and iPads only, which have nothing
 * else until the app is built with verified links (the app's docs/runbook.md, "Friend links").
 */
export const appleLink = (code: string): string => `${SCHEME}://friend?k=${code}`

/**
 * The address that opens the app on this link in this browser, or null where there is none to trust: a computer, a
 * browser that does not say what it is. An Android phone (in desktop mode it says "X11; Linux") gets an address that
 * names our package: the browser hands it to that app or to none, and then opens Google Play, without the code
 * (https://developer.chrome.com/docs/android/intents).
 */
export function friendDeepLink(code: string, userAgent: string | null): string | null {
  const agent = userAgent ?? ''
  if (/android|x11; linux/i.test(agent)) {
    const fallback = PLAY_STORE_URL ? `S.browser_fallback_url=${encodeURIComponent(PLAY_STORE_URL)};` : ''
    return `intent://friend?k=${code}#Intent;scheme=${SCHEME};package=${PACKAGE};${fallback}end`
  }
  return /iphone|ipad|ipod/i.test(agent) ? appleLink(code) : null
}

/** An iPad says it is a Mac, and so does an iPhone asked for the desktop site: the page has to look whether it is touched. */
export const saysMac = (userAgent: string | null): boolean => /macintosh/i.test(userAgent ?? '')
