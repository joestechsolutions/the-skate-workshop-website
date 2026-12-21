import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { ESTIMATE, FREE_TODAY, LIMITS, WHAT_CHANGES, WHY_PAID } from '@/lib/pricing'

// Version A of /pricing (Joe, 2026-12-20): free in early access, real limits, an estimate marked as one. Willy has not
// said yes to his plans, so no plan name, no review from him, no exact price; no "Olympic" (protected word, US).
const ALL = [
  ...FREE_TODAY.map((item) => `${item.title} ${item.text}`),
  ...LIMITS,
  WHY_PAID,
  ESTIMATE,
  ...WHAT_CHANGES,
].join(' ')
// What a visitor can read: the page without its code comments.
const PAGE = readFileSync('src/app/pricing/page.tsx', 'utf8').replace(/\{\/\*[\s\S]*?\*\/\}/g, '').replace(/^\s*\/\/.*$/gm, '')

describe('pricing, early access', () => {
  it('names no plan, no Willy, no exact price, no Olympic', () => {
    for (const text of [ALL, PAGE]) {
      expect(text).not.toMatch(/willy|club|olympic|\d+\.\d\d/i)
    }
  })

  it('has one price-like number, the estimate, and calls it an estimate', () => {
    expect(ALL.match(/\$\s?\d+/g)).toEqual(['$20'])
    expect(ESTIMATE).toMatch(/expected to start at about \$20 a month/)
    expect(ESTIMATE).toMatch(/Final prices will be shown here and in the app before anything changes/)
    expect(PAGE).toContain('Estimate, not a price')
  })

  it('states the limits the app enforces and invents none for messages or photos', () => {
    expect(LIMITS).toContain('Clips can be up to 60 seconds.')
    expect(LIMITS).toContain('Each upload can be up to 50 MB.')
    expect(LIMITS.join(' ')).toMatch(/so we may add limits/)
  })

  it('says what will change and that nothing is charged without a choice', () => {
    expect(WHAT_CHANGES.join(' ')).toMatch(/kept for 90 days/)
    expect(WHAT_CHANGES.join(' ')).toMatch(/Nothing you use today will be charged without you choosing a plan/)
    expect(PAGE).toContain('Nothing is charged unless you choose a plan.')
  })

  it('sends coaches to /coaches', () => {
    expect(PAGE).toContain('href="/coaches"')
  })
})
