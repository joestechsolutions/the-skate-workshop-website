import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { CAPACITY_LINE } from '@/lib/capacity'

describe('the honest capacity line', () => {
  it('says Willy coaches a small group and that the app works before he says yes', () => {
    expect(CAPACITY_LINE).toMatch(/small group/)
    expect(CAPACITY_LINE).toMatch(/Ask to join/)
    expect(CAPACITY_LINE).not.toMatch(/olympic/i)
  })
  it.each(['src/app/page.tsx', 'src/app/features/page.tsx', 'src/app/download/page.tsx'])(
    '%s shows it',
    (file) => {
      expect(readFileSync(file, 'utf8')).toContain('{CAPACITY_LINE}')
    },
  )
})
