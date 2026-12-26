import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { WHAT_TO_EXPECT } from '@/components/WhatToExpect'

// Joe, 2026-12-15: no false advertisement that Willy gives feedback to everyone; explain the limits; no prices yet.
const PAGES = [
  'src/app/layout.tsx',
  'src/app/page.tsx',
  'src/app/about/page.tsx',
  'src/app/features/page.tsx',
  'src/app/pricing/page.tsx',
  'src/app/download/page.tsx',
  'src/components/HeroSection.tsx',
  'src/components/WhatToExpect.tsx',
  'src/lib/capacity.ts',
]

describe('honest about who gives feedback', () => {
  it.each(PAGES)('%s promises no personal feedback from Willy to everyone', (file) => {
    const text = readFileSync(file, 'utf8')
    expect(text).not.toMatch(/send me your clips/i)
    expect(text).not.toMatch(/message me/i)
    expect(text).not.toMatch(/I'll give you .*feedback/i)
    expect(text).not.toMatch(/train with willy/i)
    expect(text).not.toMatch(/you're on his list/i)
    expect(text).not.toMatch(/unlimited|guaranteed|instant/i)
  })

  it('says who gives feedback, that Willy says yes or no, and that a review from him is not promised, with no price', () => {
    const all = WHAT_TO_EXPECT.map((item) => `${item.title} ${item.text}`).join(' ')
    expect(all).toMatch(/your own coach/)
    expect(all).toMatch(/a yes or a no/)
    expect(all).toMatch(/time is limited/)
    expect(all).toMatch(/Nothing is promised yet/)
    expect(all).not.toMatch(/\$|\d+\.\d\d|olympic/i)
  })

  it.each(['src/app/features/page.tsx', 'src/app/pricing/page.tsx'])('%s shows What to expect', (file) => {
    expect(readFileSync(file, 'utf8')).toContain('<WhatToExpect />')
  })

  it('the pricing page shows no price: its one number is the estimate, in src/lib/pricing.ts', () => {
    const visible = readFileSync('src/app/pricing/page.tsx', 'utf8').replace(/\{\/\*[\s\S]*?\*\/\}/g, '').replace(/^\s*\/\/.*$/gm, '')
    expect(visible).not.toMatch(/\$\s?\d/)
  })
})
