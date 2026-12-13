// @vitest-environment node
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import type { NextRequest } from 'next/server'
import { FIELD_LIMITS, MAX_BODY_BYTES } from '../lib/form-limits'

// Security audit 2026-12-12, item 3: every form API caps each text field and refuses an
// oversize body before reading it. Supabase is faked: inserts are recorded, nothing leaves the test.

const db = vi.hoisted(() => ({ inserts: [] as Array<{ table: string; row: Record<string, unknown> }> }))

vi.mock('@supabase/supabase-js', () => ({
  createClient: () => ({
    from: (table: string) => ({
      select: () => ({ ilike: () => ({ limit: async () => ({ data: [], error: null }) }) }),
      insert: async (row: Record<string, unknown>) => {
        db.inserts.push({ table, row })
        return { error: null }
      },
    }),
  }),
}))

import { POST as waitlist } from '../app/api/waitlist/route'
import { POST as contact } from '../app/api/contact/route'
import { POST as coachApplication } from '../app/api/coach-application/route'
import { POST as downloadAccess } from '../app/api/download-access/route'

type Handler = (request: NextRequest) => Promise<Response>

const send = (handler: Handler, body: string, headers: Record<string, string> = {}) =>
  handler(
    new Request('http://localhost/api/form', {
      method: 'POST',
      headers: { 'content-type': 'application/json', ...headers },
      body,
    }) as unknown as NextRequest,
  )
const post = (handler: Handler, body: unknown) => send(handler, JSON.stringify(body))

const FROM_THE_FORM = { comment: '', elapsedMs: 4200 }

// A valid email of exactly `length` characters: a 64-letter local part, then 50-letter
// domain labels (real labels stop at 63), then ".com".
const emailOf = (length: number) => {
  let domain = 'com'
  while (64 + 1 + domain.length < length) {
    const room = length - (64 + 1 + domain.length) - 1
    domain = `${'b'.repeat(Math.min(50, Math.max(1, room)))}.${domain}`
  }
  const email = `${'a'.repeat(64)}@${domain}`
  if (email.length !== length) throw new Error(`emailOf(${length}) made ${email.length}`)
  return email
}

const routes = [
  {
    route: 'waitlist',
    handler: waitlist,
    person: { email: 'rider@example.com', name: 'Maria Lopez' },
    fields: { email: FIELD_LIMITS.email, name: FIELD_LIMITS.name },
  },
  {
    route: 'contact',
    handler: contact,
    person: {
      name: 'Maria Lopez',
      email: 'rider@example.com',
      subject: 'Weekend lessons',
      inquiryType: 'coaching',
      message: 'Do you teach beginners on weekends?',
    },
    fields: { name: FIELD_LIMITS.name, email: FIELD_LIMITS.email, subject: FIELD_LIMITS.subject, message: FIELD_LIMITS.message },
  },
  {
    route: 'coach-application',
    handler: coachApplication,
    person: {
      fullName: 'Maria Lopez',
      email: 'rider@example.com',
      phone: '5551234567',
      yearsExperience: '6',
      message: 'I have coached kids at my local park for years.',
    },
    fields: {
      fullName: FIELD_LIMITS.name,
      email: FIELD_LIMITS.email,
      phone: FIELD_LIMITS.phone,
      yearsExperience: FIELD_LIMITS.yearsExperience,
      message: FIELD_LIMITS.message,
    },
  },
]

// A value of `length` characters that is otherwise valid for the field.
const valueOf = (field: string, length: number) => {
  if (field === 'email') return emailOf(length)
  if (field === 'phone' || field === 'yearsExperience') return '5'.repeat(length)
  return 'a'.repeat(length)
}

beforeEach(() => {
  db.inserts.length = 0
  vi.stubEnv('SUPABASE_URL', 'https://example.supabase.invalid')
  vi.stubEnv('SUPABASE_SERVICE_ROLE_KEY', 'test-only-not-a-key')
  vi.spyOn(console, 'warn').mockImplementation(() => {})
  vi.spyOn(console, 'error').mockImplementation(() => {})
})

afterEach(() => {
  vi.unstubAllEnvs()
  vi.restoreAllMocks()
})

describe('the field limits', () => {
  it('are the sizes the audit asked for', () => {
    expect(FIELD_LIMITS).toMatchObject({ name: 100, email: 254, subject: 200, message: 5000 })
    expect(MAX_BODY_BYTES).toBe(32 * 1024)
  })
})

describe.each(routes)('POST /api/$route', ({ handler, person, fields }) => {
  it.each(Object.entries(fields))('stores %s at its limit (%i characters)', async (field, limit) => {
    const res = await post(handler, { ...person, ...FROM_THE_FORM, [field]: valueOf(field, limit) })

    expect(res.status).toBe(200)
    expect(db.inserts).toHaveLength(1)
  })

  it.each(Object.entries(fields))('rejects %s one character over its limit (%i) with 400 and stores nothing', async (field, limit) => {
    const res = await post(handler, { ...person, ...FROM_THE_FORM, [field]: valueOf(field, limit + 1) })

    expect(res.status).toBe(400)
    expect(db.inserts).toEqual([])
  })

  it('refuses a body over 32 KB with 413 and stores nothing', async () => {
    const res = await post(handler, { ...person, ...FROM_THE_FORM, padding: 'x'.repeat(MAX_BODY_BYTES) })

    expect(res.status).toBe(413)
    expect(db.inserts).toEqual([])
  })

  it('refuses a declared Content-Length over 32 KB before reading the body', async () => {
    const res = await send(handler, JSON.stringify({ ...person, ...FROM_THE_FORM }), {
      'content-length': String(MAX_BODY_BYTES + 1),
    })

    expect(res.status).toBe(413)
    expect(db.inserts).toEqual([])
  })

  it('answers a body that is not JSON with 400, not a 500', async () => {
    const res = await send(handler, 'not json')

    expect(res.status).toBe(400)
    expect(db.inserts).toEqual([])
  })

  it('still drops a filled honeypot with the normal success', async () => {
    const res = await post(handler, { ...person, ...FROM_THE_FORM, comment: 'Acme Inc' })

    expect(res.status).toBe(200)
    expect(db.inserts).toEqual([])
  })
})

describe('POST /api/download-access', () => {
  it('refuses a body over 32 KB with 413', async () => {
    const res = await post(downloadAccess, { code: 'x'.repeat(MAX_BODY_BYTES) })

    expect(res.status).toBe(413)
  })
})
