// @vitest-environment node
import { describe, it, expect, vi, beforeEach, afterEach, type MockInstance } from 'vitest'
import type { NextRequest } from 'next/server'
import { MIN_FILL_MS } from '../lib/bot-check'

// The three form APIs with the invisible bot check (spec: website-bot-check.md).
// Supabase is faked here: every table call is recorded and nothing leaves the test.

const db = vi.hoisted(() => ({
  calls: [] as string[],
  inserts: [] as Array<{ table: string; row: Record<string, unknown> }>,
  onList: new Set<string>(),
}))

vi.mock('@supabase/supabase-js', () => ({
  createClient: () => ({
    from: (table: string) => ({
      select: () => ({
        ilike: (_column: string, email: string) => ({
          limit: async () => {
            db.calls.push(`${table}: look up`)
            return { data: db.onList.has(email) ? [{ id: 'row-1' }] : [], error: null }
          },
        }),
      }),
      insert: async (row: Record<string, unknown>) => {
        db.calls.push(`${table}: insert`)
        db.inserts.push({ table, row })
        return { error: null }
      },
    }),
  }),
}))

import { POST as waitlist } from '../app/api/waitlist/route'
import { POST as contact } from '../app/api/contact/route'
import { POST as coachApplication } from '../app/api/coach-application/route'

const post = (handler: (request: NextRequest) => Promise<Response>, body: unknown) =>
  handler(
    new Request('http://localhost/api/form', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    }) as unknown as NextRequest,
  )

// What the form adds to every post: an empty honeypot and how long the form was up.
const FROM_THE_FORM = { comment: '', elapsedMs: 4200 }
const BOT_NAME = 'XkQzPtWrMnBvLcHdJf'

const routes = [
  {
    route: 'waitlist',
    handler: waitlist,
    table: 'waitlist',
    person: { email: 'rider@example.com', name: 'Maria Lopez' },
    nameField: 'name',
    success: { success: true, message: 'Successfully joined the waitlist!', email: 'rider@example.com' },
    stored: (row: Record<string, unknown>) => ({ name: row.name, flag: row.source }),
    clean: { name: 'Maria Lopez', flag: 'website' },
    flagged: (flag: string) => `website (flagged: ${flag})`,
  },
  {
    route: 'contact',
    handler: contact,
    table: 'contact_submissions',
    person: {
      name: 'Maria Lopez',
      email: 'rider@example.com',
      subject: 'Weekend lessons',
      inquiryType: 'coaching',
      message: 'Do you teach beginners on weekends?',
    },
    nameField: 'name',
    success: { success: true, message: "Message received! We'll get back to you soon." },
    stored: (row: Record<string, unknown>) => ({ name: row.name, flag: row.subject }),
    clean: { name: 'Maria Lopez', flag: 'Weekend lessons' },
    flagged: (flag: string) => `[flagged: ${flag}] Weekend lessons`,
  },
  {
    route: 'coach-application',
    handler: coachApplication,
    table: 'coach_applications',
    person: {
      fullName: 'Maria Lopez',
      email: 'rider@example.com',
      phone: '5551234567',
      yearsExperience: '6',
      message: 'I have coached kids at my local park for years.',
    },
    nameField: 'fullName',
    success: { success: true, message: "Application received! We'll be in touch soon." },
    stored: (row: Record<string, unknown>) => {
      const payload = row.payload as Record<string, unknown>
      return { name: payload.fullName, flag: payload.flagged ?? 'none' }
    },
    clean: { name: 'Maria Lopez', flag: 'none' },
    flagged: (flag: string) => [flag],
  },
]

let warn: MockInstance<typeof console.warn>

beforeEach(() => {
  db.calls.length = 0
  db.inserts.length = 0
  db.onList.clear()
  vi.stubEnv('SUPABASE_URL', 'https://example.supabase.invalid')
  vi.stubEnv('SUPABASE_SERVICE_ROLE_KEY', 'test-only-not-a-key')
  warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
  vi.spyOn(console, 'error').mockImplementation(() => {})
})

afterEach(() => {
  vi.unstubAllEnvs()
  vi.restoreAllMocks()
})

describe.each(routes)('POST /api/$route', ({ route, handler, table, person, nameField, success, stored, clean, flagged }) => {
  it('stores a person who used the form, unflagged, and none of the bot-check fields', async () => {
    const res = await post(handler, { ...person, ...FROM_THE_FORM })

    expect(res.status).toBe(200)
    expect(await res.json()).toEqual(success)
    expect(db.inserts).toHaveLength(1)
    expect(db.inserts[0].table).toBe(table)
    expect(stored(db.inserts[0].row)).toEqual(clean)
    expect(JSON.stringify(db.inserts[0].row)).not.toMatch(/comment|elapsedMs/)
    expect(warn).not.toHaveBeenCalled()
  })

  it('drops a filled honeypot: the same success, and nothing is looked up or stored', async () => {
    const res = await post(handler, { ...person, ...FROM_THE_FORM, comment: 'Acme Inc' })

    expect(res.status).toBe(200)
    expect(await res.json()).toEqual(success)
    expect(db.calls).toEqual([])
    expect(warn).toHaveBeenCalledWith(`[bot-check] /api/${route}: dropped a post (honeypot)`)
    expect(JSON.stringify(warn.mock.calls)).not.toContain('rider@example.com')
  })

  it.each([0, 300, MIN_FILL_MS - 1])('drops a post sent %i ms after the form appeared: the same success, nothing stored', async (ms) => {
    const res = await post(handler, { ...person, ...FROM_THE_FORM, elapsedMs: ms })

    expect(res.status).toBe(200)
    expect(await res.json()).toEqual(success)
    expect(db.calls).toEqual([])
    expect(warn).toHaveBeenCalledWith(`[bot-check] /api/${route}: dropped a post (too fast)`)
  })

  it(`stores a phone-autofilled post sent ${MIN_FILL_MS} ms after the form appeared`, async () => {
    const res = await post(handler, { ...person, ...FROM_THE_FORM, elapsedMs: MIN_FILL_MS })

    expect(res.status).toBe(200)
    expect(db.inserts).toHaveLength(1)
    expect(stored(db.inserts[0].row)).toEqual(clean)
  })

  it('drops a filled honeypot before validation, so a bot learns nothing from errors', async () => {
    const res = await post(handler, { comment: 'Acme Inc', email: 'not-an-email' })

    expect(res.status).toBe(200)
    expect(await res.json()).toMatchObject({ success: true, message: success.message })
    expect(db.calls).toEqual([])
  })

  it.each([BOT_NAME, 'DeLaCruz'])('stores a name that looks random (%s), flagged for review, never dropped', async (name) => {
    const res = await post(handler, { ...person, ...FROM_THE_FORM, [nameField]: name })

    expect(res.status).toBe(200)
    expect(await res.json()).toEqual(success)
    expect(db.inserts).toHaveLength(1)
    expect(stored(db.inserts[0].row)).toEqual({ name, flag: flagged('random-letters name') })
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('flagged: random-letters name'))
    expect(JSON.stringify(warn.mock.calls)).not.toContain(name)
  })

  it('stores a post that comes without the form timing (an old page, a script), flagged', async () => {
    const res = await post(handler, person)

    expect(res.status).toBe(200)
    expect(db.inserts).toHaveLength(1)
    expect(stored(db.inserts[0].row)).toEqual({ ...clean, flag: flagged('no form timing') })
  })

  it('still rejects an empty post with 400, which the deploy smoke test checks', async () => {
    const res = await post(handler, {})

    expect(res.status).toBe(400)
    expect(db.inserts).toEqual([])
  })
})

describe('POST /api/waitlist', () => {
  it('still tells a person who is already on the list', async () => {
    db.onList.add('rider@example.com')
    const res = await post(waitlist, { email: 'Rider@Example.com', ...FROM_THE_FORM })

    expect(res.status).toBe(400)
    expect((await res.json()).message).toMatch(/already on the waitlist/)
    expect(db.inserts).toEqual([])
  })

  it('never checks the list for a dropped post, so a bot cannot learn who signed up', async () => {
    db.onList.add('rider@example.com')
    const res = await post(waitlist, { email: 'Rider@Example.com', ...FROM_THE_FORM, elapsedMs: 40 })

    expect(res.status).toBe(200)
    expect(await res.json()).toEqual({ success: true, message: 'Successfully joined the waitlist!', email: 'rider@example.com' })
    expect(db.calls).toEqual([])
  })
})
