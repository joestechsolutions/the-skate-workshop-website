import { createHash } from 'crypto'
import { readFileSync } from 'fs'
import { resolve } from 'path'
import { describe, it, expect } from 'vitest'

// The legal text is one file, word for word the same in the app (src/legal-documents/master.json there).
// The app's test holds this same number. If you change the text, change it in BOTH repos, then both numbers.
const MASTER_SHA256 = 'e3b5011f5df2b5bb296edf48d62666966c93e2fa8dab1c9317d8fc1e2b7b0085'

describe('legal master.json', () => {
  it('is the same file the app carries', () => {
    const bytes = readFileSync(resolve(__dirname, '../legal/master.json'))
    expect(createHash('sha256').update(bytes).digest('hex')).toBe(MASTER_SHA256)
  })
})
