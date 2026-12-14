// The stop page for the parents' weekly email (the app repo's supabase/functions/guardian-digest).
// The email's "stop these emails" link and its List-Unsubscribe header point here,
// /recap/stop?t=<token>, because Supabase serves a function's HTML as text/plain: a parent who
// opened the function's own page saw source and a button that could not be pressed.
//
// A GET never stops anything (mail scanners open links): it only shows the page and its button.
// A POST (that button, or a mail app's RFC 8058 one-click POST with `List-Unsubscribe=One-Click`)
// hands the token to the function's existing stop, which checks its signature and records the
// stop once. This side reads nothing and stores nothing: no address, no name, no database.

/** The function's stop endpoint (project opdylccotyxejwikbqyb). It takes the token as ?stop=. */
export const DIGEST_STOP_ENDPOINT = 'https://opdylccotyxejwikbqyb.supabase.co/functions/v1/guardian-digest'
const TIMEOUT_MS = 10_000

// The token the function signs (stop-link.ts): an athlete uuid, a dot, an HMAC-SHA256 in base64url (43 chars).
const TOKEN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.[A-Za-z0-9_-]{43}$/i

export type StopResult = 'stopped' | 'not-valid' | 'failed'

/** The token from a stop URL when it has the right shape, else null. */
export function tokenFrom(url: string): string | null {
  const token = new URL(url).searchParams.get('t')
  return token && TOKEN.test(token) ? token : null
}

/** Asks the function to record the stop. 200: stopped. 400: the signature or the athlete did not check out. */
export async function recordStop(token: string, fetcher: typeof fetch = fetch): Promise<StopResult> {
  try {
    const answer = await fetcher(`${DIGEST_STOP_ENDPOINT}?stop=${encodeURIComponent(token)}`, {
      method: 'POST',
      headers: { 'content-type': 'application/x-www-form-urlencoded' },
      body: 'List-Unsubscribe=One-Click',
      redirect: 'manual',
      cache: 'no-store',
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
    if (answer.status === 200) return 'stopped'
    if (answer.status === 400) return 'not-valid'
    console.error(`recap stop: the function answered ${answer.status}`)
    return 'failed'
  } catch (error) {
    console.error('recap stop: the function did not answer', error)
    return 'failed'
  }
}

const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')

export const WORDS = {
  confirmTitle: 'Stop the weekly email?',
  confirmBody:
    'You will get no more weekly emails from The Skate Workshop about this skater’s coaching at this address.',
  button: 'Stop these emails',
  confirmFoot: 'Changed your mind? Close this page. Nothing changes until you tap the button.',
  stoppedTitle: 'These emails have stopped.',
  stoppedBody: 'You will not get the weekly email at this address again. Nothing else has changed.',
  notValidTitle: 'That link is not valid.',
  notValidBody:
    'Use the “stop these emails” link at the bottom of the newest email, or write to privacy@theskateworkshop.app and we will stop it for you.',
  failedTitle: 'That did not work.',
  failedBody: 'Nothing was stopped. Try again in a minute.',
}

type View = 'confirm' | StopResult

/** The whole page: plain HTML, the brand's red label bar, one button at most, no script. */
export function stopPage(view: View, token: string | null): string {
  const form = token
    ? `<form method="post" action="/recap/stop?t=${escape(token)}"><button type="submit">${escape(WORDS.button)}</button></form>`
    : ''
  const [title, body, extra] = {
    confirm: [WORDS.confirmTitle, WORDS.confirmBody, `${form}<p class="foot">${escape(WORDS.confirmFoot)}</p>`],
    stopped: [WORDS.stoppedTitle, WORDS.stoppedBody, ''],
    'not-valid': [WORDS.notValidTitle, WORDS.notValidBody, ''],
    failed: [WORDS.failedTitle, WORDS.failedBody, form],
  }[view]
  return [
    '<!doctype html><html lang="en"><head><meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    '<meta name="robots" content="noindex">',
    `<title>${escape(title)} | The Skate Workshop</title>`,
    '<style>',
    'body{margin:0;background:#FFFFFF;color:#2C292A;font-family:-apple-system,BlinkMacSystemFont,system-ui,sans-serif;line-height:1.5}',
    '.bar{background:#D7232B;color:#FFFFFF;padding:14px 24px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;font-size:14px}',
    'main{max-width:32em;padding:32px 24px}',
    'h1{font-size:26px;line-height:1.25;margin:0 0 12px}',
    'p{font-size:17px;margin:0 0 24px}',
    'button{min-height:48px;padding:0 24px;border:0;border-radius:12px;background:#2C292A;color:#FFFFFF;font:inherit;font-size:17px;font-weight:700;cursor:pointer}',
    '.foot{font-size:15px;color:#5E5859;margin-top:16px}',
    'footer{max-width:32em;padding:0 24px 32px;font-size:14px;color:#5E5859}',
    'footer a{color:#2C292A}',
    '</style></head><body>',
    '<div class="bar">The Skate Workshop</div>',
    `<main><h1>${escape(title)}</h1><p>${escape(body)}</p>${extra}</main>`,
    '<footer><a href="/privacy">Privacy Policy</a> · <a href="mailto:support@theskateworkshop.app">support@theskateworkshop.app</a></footer>',
    '</body></html>',
  ].join('\n')
}

const STATUS: Record<View, number> = { confirm: 200, stopped: 200, 'not-valid': 400, failed: 503 }

export function stopResponse(view: View, token: string | null): Response {
  return new Response(stopPage(view, token), {
    status: STATUS[view],
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex',
      'Referrer-Policy': 'no-referrer',
    },
  })
}
