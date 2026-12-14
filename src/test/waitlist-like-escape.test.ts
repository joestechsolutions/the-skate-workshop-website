// @vitest-environment node
import { describe, it, expect } from 'vitest'
import { exactLikePattern } from '../lib/waitlist-store'

// The waitlist lookup is an ilike; these characters must match only themselves.
describe('exactLikePattern', () => {
  it('leaves an ordinary address alone', () => {
    expect(exactLikePattern('rider@example.com')).toBe('rider@example.com')
  })

  it('escapes _ so it is not a one-character wildcard', () => {
    expect(exactLikePattern('a_b@example.com')).toBe('a\\_b@example.com')
  })

  it('escapes % and the backslash itself', () => {
    expect(exactLikePattern('%@x.co')).toBe('\\%@x.co')
    expect(exactLikePattern('a\\b')).toBe('a\\\\b')
  })

  it('matches a real LIKE engine: the escaped pattern only finds the exact address', () => {
    // A tiny ILIKE: % = any run, _ = any one char, backslash escapes the next char.
    const ilike = (value: string, pattern: string) => {
      let re = ''
      for (let i = 0; i < pattern.length; i++) {
        const c = pattern[i]
        if (c === '\\') re += pattern[++i].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
        else if (c === '%') re += '.*'
        else if (c === '_') re += '.'
        else re += c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      }
      return new RegExp(`^${re}$`, 'i').test(value)
    }
    expect(ilike('axb@example.com', 'a_b@example.com')).toBe(true) // the old hole
    expect(ilike('axb@example.com', exactLikePattern('a_b@example.com'))).toBe(false)
    expect(ilike('A_B@Example.com', exactLikePattern('a_b@example.com'))).toBe(true)
  })
})
