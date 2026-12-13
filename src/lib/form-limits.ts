// Size limits for the site's forms (security audit 2026-12-12, item 3).
//
// FIELD_LIMITS: the longest value each text field may hold, in characters. The API routes
// enforce them with zod .max(); the forms use the same numbers so a person sees the reason
// before posting. MAX_BODY_BYTES: the largest JSON body a form API reads at all. A real
// post is well under 12 KB even with every field at its limit.
//
// No React and no Next imports: the forms and the API routes share this file.

export const FIELD_LIMITS = {
  name: 100,
  email: 254,
  subject: 200,
  message: 5000,
  phone: 30,
  yearsExperience: 10,
} as const

export const MAX_BODY_BYTES = 32 * 1024

/** Thrown when a body is larger than MAX_BODY_BYTES. The route answers 413. */
export class BodyTooLargeError extends Error {
  constructor() {
    super(`Request body is larger than ${MAX_BODY_BYTES} bytes`)
  }
}

/** Thrown when a body is not JSON. The route answers 400. */
export class BadJsonError extends Error {
  constructor() {
    super('Request body is not JSON')
  }
}

/** Reads a JSON body, refusing it as soon as it passes MAX_BODY_BYTES. A declared
 *  Content-Length over the cap is refused before anything is read; a body without one
 *  is read in chunks and stopped at the cap, so an oversize stream is never held whole. */
export async function readJsonBody(request: Request): Promise<unknown> {
  const declared = Number(request.headers.get('content-length'))
  if (Number.isFinite(declared) && declared > MAX_BODY_BYTES) throw new BodyTooLargeError()

  const chunks: Uint8Array[] = []
  let size = 0
  if (request.body) {
    const reader = request.body.getReader()
    for (;;) {
      const { done, value } = await reader.read()
      if (done) break
      size += value.byteLength
      if (size > MAX_BODY_BYTES) {
        await reader.cancel()
        throw new BodyTooLargeError()
      }
      chunks.push(value)
    }
  }

  const bytes = new Uint8Array(size)
  let offset = 0
  for (const chunk of chunks) {
    bytes.set(chunk, offset)
    offset += chunk.byteLength
  }

  try {
    return JSON.parse(new TextDecoder().decode(bytes))
  } catch {
    throw new BadJsonError()
  }
}
