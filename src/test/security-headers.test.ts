// @vitest-environment node
import { describe, it, expect } from 'vitest'
import { createRequire } from 'module'

// Security audit 2026-12-12, item 4: security headers on every response, set in next.config.js.

const require = createRequire(import.meta.url)
const nextConfig = require('../../next.config.js') as {
  headers: () => Promise<Array<{ source: string; headers: Array<{ key: string; value: string }> }>>
}

async function everyPathHeaders() {
  const rules = await nextConfig.headers()
  const all = rules.find((rule) => rule.source === '/:path*')
  expect(all, 'a header rule that matches every path').toBeDefined()
  return Object.fromEntries(all!.headers.map(({ key, value }) => [key.toLowerCase(), value]))
}

describe('security headers', () => {
  it('sends the five fixed headers on every path', async () => {
    const headers = await everyPathHeaders()

    expect(headers['x-content-type-options']).toBe('nosniff')
    expect(headers['referrer-policy']).toBe('strict-origin-when-cross-origin')
    expect(headers['x-frame-options']).toBe('DENY')
    expect(headers['strict-transport-security']).toBe('max-age=31536000; includeSubDomains')
    for (const feature of ['camera', 'microphone', 'geolocation']) {
      expect(headers['permissions-policy']).toContain(`${feature}=()`)
    }
  })

  it('sends the content security policy as report-only, so it cannot break a page', async () => {
    const headers = await everyPathHeaders()

    expect(headers['content-security-policy']).toBeUndefined()
    const csp = headers['content-security-policy-report-only']
    expect(csp).toContain("default-src 'self'")
    expect(csp).toContain("frame-ancestors 'none'")
    expect(csp).toContain("object-src 'none'")
    // The about page's emoji come from Twemoji's CDN.
    expect(csp).toMatch(/img-src [^;]*https:\/\/cdn\.jsdelivr\.net/)
  })
})
