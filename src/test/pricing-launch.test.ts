import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { CLIP_RULES, SMALL_PRINT, TIERS } from '@/lib/pricing-launch'

// The launch page (DRAFT, waits for Willy's yes): the Paywall plan's tiers, prices, cap and 90-day rule, as accepted.
describe('pricing, launch', () => {
  it('has the plan’s three tiers at the plan’s prices', () => {
    expect(TIERS.map((t) => [t.name, t.price])).toEqual([
      ['Free', '$0'],
      ['Willy’s Club', '$19.99 a month'],
      ['Willy Review', '$39.99, or 3 for $99.99'],
    ])
  })

  it('states the 3 days, the weekly cap of 10, the 90-day rule and how to cancel', () => {
    const all = [...TIERS.flatMap((t) => [t.note, ...t.items]), ...CLIP_RULES, ...SMALL_PRINT].join(' ')
    expect(all).toMatch(/within 3 days/)
    expect(all).toMatch(/10 a week/)
    expect(all).toMatch(/kept for 90 days/)
    expect(all).toMatch(/Cancel any time in your phone’s subscription settings/)
    expect(all).not.toMatch(/olympic|guarantee|unlimited/i)
  })

  it('the page has no web checkout and sends coaches to /coaches', () => {
    const page = readFileSync('src/app/pricing/page.tsx', 'utf8')
    expect(page).toContain('href="/coaches"')
    expect(page).not.toMatch(/checkout|stripe/i)
  })
})
