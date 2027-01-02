import { createHash } from 'crypto'
import { readFileSync } from 'fs'
import { resolve } from 'path'
import { describe, it, expect } from 'vitest'

// The legal text is one file, word for word the same in the app (src/legal-documents/master.json there).
// The app's test holds this same number. If you change the text, change it in BOTH repos, then both numbers.
const MASTER_SHA256 = '4741e83524881f4f8e313150c6f573e7c16c19ad2da30a9dbf086a1fbbe084ce'

describe('legal master.json', () => {
  it('is the same file the app carries', () => {
    const bytes = readFileSync(resolve(__dirname, '../legal/master.json'))
    expect(createHash('sha256').update(bytes).digest('hex')).toBe(MASTER_SHA256)
  })
})
