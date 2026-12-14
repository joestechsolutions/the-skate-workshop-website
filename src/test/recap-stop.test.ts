// @vitest-environment node
import { afterEach, describe, expect, it, vi } from 'vitest'
import { DIGEST_STOP_ENDPOINT, recordStop, stopPage, WORDS } from '../lib/recap-stop'
import { GET, POST } from '../app/recap/stop/route'

// The parents' weekly email's stop page. The function is faked: nothing leaves the test, and no
// real address exists anywhere here (the token carries none).

const TOKEN = '11111111-2222-4333-8444-555555555555.' + 'A'.repeat(42) + 'Q'
const url = (t: string | null) => `https://theskateworkshop.app/recap/stop${t === null ? '' : `?t=${encodeURIComponent(t)}`}`
const oneClick = (t: string | null) =>
  new Request(url(t), {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: 'List-Unsubscribe=One-Click',
  })

function fakeFunction(status: number | 'down') {
  const calls: Array<{ url: string; method?: string }> = []
  const fetcher = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
    calls.push({ url: String(input), method: init?.method })
    if (status === 'down') throw new TypeError('fetch failed')
    return new Response('<p>whatever</p>', { status })
  })
  vi.stubGlobal('fetch', fetcher)
  return calls
}

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('GET /recap/stop', () => {
  it('shows the confirm page as real HTML and never calls the function', async () => {
    const calls = fakeFunction(200)
    const page = await GET(new Request(url(TOKEN)))
    expect(page.status).toBe(200)
    expect(page.headers.get('content-type')).toBe('text/html; charset=utf-8')
    expect(page.headers.get('cache-control')).toBe('no-store')
    const html = await page.text()
    expect(html).toContain(WORDS.confirmTitle)
    expect(html.match(/<form /g)).toHaveLength(1)
    expect(html).toContain(`<form method="post" action="/recap/stop?t=${TOKEN}">`)
    expect(html).toContain(`<button type="submit">${WORDS.button}</button>`)
    expect(html).not.toMatch(/<script|<img|<iframe/)
    expect(calls).toHaveLength(0)
  })

  it('answers a missing or malformed token with the not-valid page, and calls nothing', async () => {
    const calls = fakeFunction(200)
    for (const t of [null, '', 'nope', `${TOKEN}x`, `<script>.${'A'.repeat(43)}`, `${TOKEN}&stop=1`]) {
      const page = await GET(new Request(url(t)))
      expect(page.status).toBe(400)
      const html = await page.text()
      expect(html).toContain(WORDS.notValidTitle)
      expect(html).not.toContain('<form')
      expect(html).not.toContain('<script>.')
    }
    expect(calls).toHaveLength(0)
  })
})

describe('POST /recap/stop', () => {
  it('a mail app one-click POST hands the token to the function and shows the stopped page', async () => {
    const calls = fakeFunction(200)
    const page = await POST(oneClick(TOKEN))
    expect(page.status).toBe(200)
    expect(await page.text()).toContain(WORDS.stoppedTitle)
    expect(calls).toEqual([{ url: `${DIGEST_STOP_ENDPOINT}?stop=${TOKEN}`, method: 'POST' }])
  })

  it('the page button (an empty form POST) records the stop the same way', async () => {
    const calls = fakeFunction(200)
    const page = await POST(new Request(url(TOKEN), { method: 'POST', body: '' }))
    expect(page.status).toBe(200)
    expect(calls).toHaveLength(1)
  })

  it('a token the function refuses shows the not-valid page with no button', async () => {
    fakeFunction(400)
    const page = await POST(oneClick(TOKEN))
    expect(page.status).toBe(400)
    const html = await page.text()
    expect(html).toContain(WORDS.notValidTitle)
    expect(html).not.toContain('<form')
  })

  it('a function failure or no answer says nothing was stopped, offers the button again, and is not a 2xx', async () => {
    for (const status of [500, 503, 'down'] as const) {
      fakeFunction(status)
      vi.spyOn(console, 'error').mockImplementation(() => {})
      const page = await POST(oneClick(TOKEN))
      expect(page.status).toBe(503)
      const html = await page.text()
      expect(html).toContain(WORDS.failedTitle)
      expect(html).toContain(`action="/recap/stop?t=${TOKEN}"`)
    }
  })

  it('a malformed token never reaches the function', async () => {
    const calls = fakeFunction(200)
    const page = await POST(oneClick('nope'))
    expect(page.status).toBe(400)
    expect(calls).toHaveLength(0)
  })
})

describe('the page', () => {
  it('is the brand: red label bar, Workshop Black button, no outside host', () => {
    for (const view of ['confirm', 'stopped', 'not-valid', 'failed'] as const) {
      const html = stopPage(view, TOKEN)
      expect(html).toContain('#D7232B')
      expect(html).toContain('<div class="bar">The Skate Workshop</div>')
      expect(html).not.toMatch(/https?:\/\//)
    }
  })

  it('recordStop sends nothing but the token', async () => {
    const fetcher = vi.fn(async () => new Response('', { status: 200 }))
    await recordStop(TOKEN, fetcher as unknown as typeof fetch)
    const [, init] = fetcher.mock.calls[0] as unknown as [string, RequestInit]
    expect(init.body).toBe('List-Unsubscribe=One-Click')
    expect(JSON.stringify(init.headers)).not.toMatch(/authorization|apikey/i)
  })
})
