// @vitest-environment node
import { createHash } from 'node:crypto'
import { createRequire } from 'module'
import { readFileSync } from 'fs'
import { resolve } from 'path'
import { describe, expect, it } from 'vitest'
import { GET } from '../app/second-reader/route'
import { PAGE, PAGE_SCRIPT, POLICY, READER_ENDPOINT } from '../lib/second-reader-page'
import { WORDS } from '../lib/second-reader-words'

// The page behind the second reader's link, as the browser gets it. What its script does: second-reader-script.test.ts.

const require = createRequire(import.meta.url)
const nextConfig = require('../../next.config.js') as { headers: () => Promise<Array<{ source: string; headers: Array<{ key: string; value: string }> }>> }
const sha = (text: string) => `'sha256-${createHash('sha256').update(text, 'utf8').digest('base64')}'`

describe('GET /second-reader', () => {
  it('is kept by nobody, found by no search engine, and tells no other site where somebody came from', async () => {
    const page = GET()
    expect(page.status).toBe(200)
    expect(page.headers.get('content-type')).toBe('text/html; charset=utf-8')
    expect(page.headers.get('cache-control')).toBe('no-store, no-transform')
    expect(page.headers.get('x-robots-tag')).toContain('noindex')
    expect(page.headers.get('referrer-policy')).toBe('no-referrer')
    expect(page.headers.get('set-cookie')).toBeNull()
    const html = await page.text()
    expect(html).toBe(PAGE)
    expect(html).toContain('<meta name="robots" content="noindex')
    expect(html).toContain('<meta name="referrer" content="no-referrer">')
  })

  // The site's own header rule wins over what a route sends (seen on /recap/stop, 2026-12-27).
  it('has its own rule after the one for every path, so that no-referrer is what arrives', async () => {
    const rules = (await nextConfig.headers()).filter((rule) => ['/:path*', '/second-reader'].includes(rule.source))
    const last = rules.flatMap((rule) => rule.headers).filter(({ key }) => key === 'Referrer-Policy').at(-1)
    expect(last?.value).toBe('no-referrer')
  })

  it('lets in its own script and style and our function, and nothing else', () => {
    const script = PAGE.match(/<script>([\s\S]*?)<\/script>/)![1]
    const style = PAGE.match(/<style>([\s\S]*?)<\/style>/)![1]
    expect(script).toBe(PAGE_SCRIPT)
    expect(POLICY).toContain("default-src 'none'")
    expect(POLICY).toContain(`script-src ${sha(script)};`)
    expect(POLICY).toContain(`style-src ${sha(style)};`)
    expect(POLICY).toContain(`connect-src ${READER_ENDPOINT};`)
    expect(POLICY).toContain("frame-ancestors 'none'")
    expect(POLICY).not.toMatch(/unsafe|\*/)
    // One script and one style, both in the page: nothing is loaded, no picture, no font, no counter.
    expect(PAGE.match(/<script/g)).toHaveLength(1)
    expect(PAGE).not.toMatch(/<(img|link|iframe|object|embed|video|audio|form)\b|\bsrc=|\bstyle=|\bon[a-z]+="/i)
    const elsewhere = [...PAGE.matchAll(/https?:\/\/[^\s"'<\\]+/g)].map((found) => found[0])
    expect([...new Set(elsewhere)].sort()).toEqual([READER_ENDPOINT, 'https://report.cybertip.org'].sort())
  })

  it('is not the site’s layout: no navigation, no analytics', () => {
    expect(PAGE).not.toMatch(/analytics|_next|vercel|gtag|beacon/i)
    for (const file of ['src/app/second-reader/route.ts', 'src/lib/second-reader-page.ts', 'src/lib/second-reader-script.ts']) {
      const imports = [...readFileSync(resolve(__dirname, '../..', file), 'utf8').matchAll(/from '([^']+)'/g)].map((found) => found[1])
      for (const from of imports) expect(from).toMatch(/^(node:crypto|(@\/lib|\.)\/second-reader-[a-z]+)$/)
    }
  })

  // Names come with a report, from the server. (No name is listed here either: this repository is public.)
  it('names nobody: no mail address stands in it, and what its words say of people has a place for a name', () => {
    expect(PAGE).not.toMatch(/[a-z0-9._-]+@[a-z0-9-]+\.[a-z]/i)
    expect(PAGE).toContain('<title>The Skate Workshop</title>')
    for (const words of [WORDS.is.their_coach, WORDS.is.their_coach_before, WORDS.is.other, WORDS.note, WORDS.noFamily, WORDS.end]) expect(words).toContain('{from}')
    expect(WORDS.lookedLine).toContain('{by}')
  })

  it('promises nothing that is not so: it never says that somebody cannot see a report', () => {
    expect(JSON.stringify(WORDS)).not.toMatch(/can.?not see|can.t see|never see|nobody else (can|will)|only you/i)
  })

  it('is written for an old phone: no arrow, no template, no promise, nothing of after 2009', () => {
    expect(PAGE_SCRIPT).not.toMatch(/=>|`|\b(const|let|class|async|await|fetch|Promise|URLSearchParams)\b\s*[\w({]/)
    expect(PAGE_SCRIPT).not.toMatch(/\.(includes|padStart|flatMap|flat|closest|append|remove|replaceChildren|matchAll|at)\(/)
    expect(() => new Function(PAGE_SCRIPT)).not.toThrow()
  })

  it('puts nothing in as HTML', () => {
    expect(PAGE_SCRIPT).not.toMatch(/innerHTML|outerHTML|insertAdjacentHTML|document\.write|eval\(/)
  })
})
