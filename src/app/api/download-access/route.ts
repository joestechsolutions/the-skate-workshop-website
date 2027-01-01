import { NextRequest, NextResponse } from 'next/server'
import { getCloudflareContext } from '@opennextjs/cloudflare'
import { accessFor } from '@/lib/download-access'
import { tooManyTries, type Counters } from '@/lib/attempt-limit'
import { BodyTooLargeError, readJsonBody } from '@/lib/form-limits'

// No page asks this any more: the pass code box came off Get the app with the website refresh, and its component is gone
// since 2026-12-26 (Joe: "Make this simple"). Left in place, unused, until it is decided to take it away.
// Checks the download page's pass code on the server and, only when it is right, answers with the install links.
// Tries are counted first (src/lib/attempt-limit.ts): too many, from one visitor or from everybody together, and the
// code is not even looked at. A wrong code also waits before it answers. Nothing is cached anywhere.

const WRONG_WAIT_MS = 800
const headers = { 'Cache-Control': 'no-store' }

/** The Worker's counters; none when this does not run on Cloudflare (a local run). */
function counters(): Counters {
  try {
    return getCloudflareContext().env as unknown as Counters
  } catch {
    return {}
  }
}

export async function POST(request: NextRequest) {
  const visitor = request.headers.get('cf-connecting-ip') ?? ''
  if (await tooManyTries(counters(), visitor)) {
    return NextResponse.json({ ok: false, wait: true }, { status: 429, headers: { ...headers, 'Retry-After': '60' } })
  }

  let code: unknown = null
  try {
    const body = (await readJsonBody(request)) as { code?: unknown } | null
    code = body?.code
  } catch (error) {
    if (error instanceof BodyTooLargeError) {
      return NextResponse.json({ ok: false }, { status: 413, headers })
    }
    code = null
  }

  const access = accessFor(code, process.env as Record<string, string | undefined>)
  if (access.ok) return NextResponse.json({ ok: true, ...access.links }, { status: 200, headers })

  await new Promise((resolve) => setTimeout(resolve, WRONG_WAIT_MS))
  return NextResponse.json({ ok: false }, { status: 401, headers })
}
