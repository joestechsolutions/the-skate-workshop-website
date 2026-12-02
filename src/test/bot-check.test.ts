import { describe, it, expect } from 'vitest'
import {
  dropReason,
  flagLabel,
  looksRandom,
  reviewFlags,
  ELAPSED_FIELD,
  HONEYPOT_FIELD,
  MIN_FILL_MS,
  NO_TIMING_FLAG,
  RANDOM_NAME_FLAG,
} from '../lib/bot-check'

// The rules behind the invisible bot check (spec: website-bot-check.md).

// The bots on the old waitlist used random 16-18 letter names in this case shape.
const BOT_SHAPE = 'AAAaAaAaAaaAAaaAAA'

// A small seeded generator (mulberry32), so the 160 names are the same on every run.
function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// 160 names like the old site's bots: 16, 17 or 18 random letters in the bots' case shape.
const botNames = (() => {
  const random = seeded(160)
  const letters = 'abcdefghijklmnopqrstuvwxyz'
  return Array.from({ length: 160 }, (_, i) =>
    Array.from(BOT_SHAPE.slice(0, 16 + (i % 3)), (shape) => {
      const letter = letters[Math.floor(random() * letters.length)]
      return shape === 'A' ? letter.toUpperCase() : letter
    }).join(''),
  )
})()

describe('the name check', () => {
  it('flags all 160 bot-style names, whatever the letters', () => {
    expect(new Set(botNames).size).toBe(160)
    expect(botNames.filter((name) => !looksRandom(name))).toEqual([])
  })

  it('flags the bot shape even inside a full name, and a run of 5+ consonants', () => {
    for (const name of ['Maria XkQzPtWrMnBvLcHd', 'qWeRtYuIoP', 'Bdfghjk Lopez', 'Tim Grrrrrr']) {
      expect(looksRandom(name), name).toBe(true)
    }
  })

  it('passes the real names the spec lists, and other real ones', () => {
    for (const name of [
      'McDonald',
      'Schwartz',
      'Strzelecki',
      'DeAndre',
      'Willy Santos',
      'MacArthur',
      'DiCaprio',
      'McKenzie',
      "Siobhan O'Connor",
      'LaToya Jackson',
      'Nguyen Van An',
      'Krzysztof Schmidt',
      'Xochitl Engelbrecht',
      'Rhys Lynn',
      'Jean-Luc',
      'José Núñez',
      'MARIA GARCIA',
      'maria garcia',
      '',
    ]) {
      expect(looksRandom(name), name).toBe(false)
    }
    expect(looksRandom(undefined)).toBe(false)
    expect(looksRandom(null)).toBe(false)
  })

  it('counts y as a vowel', () => {
    // G-l-y-n-n would be a run of five without it.
    expect(looksRandom('Glynn')).toBe(false)
    expect(looksRandom('Flynn Wright')).toBe(false)
  })

  it('also trips on some real names, which is why it only flags and never drops', () => {
    expect(looksRandom('Nietzsche')).toBe(true) // t-z-s-c-h
    expect(looksRandom('DeLaCruz')).toBe(true) // 8 letters, 5 case switches
  })
})

describe('the drop rules', () => {
  const person = { email: 'rider@example.com', [HONEYPOT_FIELD]: '', [ELAPSED_FIELD]: 4200 }

  it('lets a person through', () => {
    expect(dropReason(person)).toBeNull()
  })

  it('drops a post whose honeypot holds anything', () => {
    for (const value of ['Acme Inc', ' x ', 0, false, true, {}, []]) {
      expect(dropReason({ ...person, [HONEYPOT_FIELD]: value }), JSON.stringify(value)).toBe('honeypot')
    }
  })

  it('does not count an empty or blank honeypot as filled', () => {
    for (const value of ['', '   ', null, undefined]) {
      expect(dropReason({ ...person, [HONEYPOT_FIELD]: value })).toBeNull()
    }
  })

  it(`drops a post sent less than ${MIN_FILL_MS} ms after the form appeared`, () => {
    for (const ms of [0, 1, 250, MIN_FILL_MS - 1, -5]) {
      expect(dropReason({ ...person, [ELAPSED_FIELD]: ms }), String(ms)).toBe('too fast')
    }
  })

  it(`keeps a post at ${MIN_FILL_MS} ms or more, which autofill plus three taps needs`, () => {
    for (const ms of [MIN_FILL_MS, MIN_FILL_MS + 1, 1500, 60_000]) {
      expect(dropReason({ ...person, [ELAPSED_FIELD]: ms }), String(ms)).toBeNull()
    }
  })

  it('never drops a post for missing or odd timing; it flags it instead', () => {
    for (const ms of [undefined, null, '200', Number.NaN]) {
      const body = { ...person, [ELAPSED_FIELD]: ms }
      expect(dropReason(body)).toBeNull()
      expect(reviewFlags(body, 'Maria')).toEqual([NO_TIMING_FLAG])
    }
  })

  it('leaves bodies that are not objects to the form validation', () => {
    for (const body of [null, undefined, 'text', 42, []]) {
      expect(dropReason(body)).toBeNull()
    }
  })
})

describe('the review flags', () => {
  it('are empty for a person who used the form', () => {
    expect(reviewFlags({ [ELAPSED_FIELD]: 4200 }, 'Maria Lopez')).toEqual([])
  })

  it('name every reason, and read well where they are stored', () => {
    const flags = reviewFlags({}, 'XkQzPtWrMnBvLcHdJf')
    expect(flags).toEqual([RANDOM_NAME_FLAG, NO_TIMING_FLAG])
    expect(flagLabel(flags)).toBe('flagged: random-letters name, no form timing')
  })
})
