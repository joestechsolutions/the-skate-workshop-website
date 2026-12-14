import { recordStop, stopResponse, tokenFrom } from '@/lib/recap-stop'

// /recap/stop?t=<token>: the parents' weekly email's stop page (src/lib/recap-stop.ts).
// GET shows the page and never stops anything; POST (the page's button, or a mail app's
// one-click unsubscribe) records the stop through the guardian-digest function.

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  const token = tokenFrom(request.url)
  return stopResponse(token ? 'confirm' : 'not-valid', token)
}

export async function POST(request: Request) {
  const token = tokenFrom(request.url)
  if (!token) return stopResponse('not-valid', null)
  const result = await recordStop(token)
  return stopResponse(result, result === 'failed' ? token : null)
}
