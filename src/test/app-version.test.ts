// @vitest-environment node
import { describe, it, expect } from 'vitest'
import { readFileSync } from 'fs'
import { resolve } from 'path'

// public/app-version.json says which version and build each store holds. "Check for updates" in every installed app
// reads it, and an answer the app cannot read is shown as "Could not check for updates", so its shape is held here.
// Whether it is TRUE is checked against the stores themselves (skate-factory/asc/version-file.py), not by a test.
const read = (path: string) => readFileSync(resolve(__dirname, '../../public', path), 'utf8')

describe('app-version.json', () => {
  it('names one version and one build number for each phone, and nothing else', () => {
    const file = JSON.parse(read('app-version.json'))

    expect(Object.keys(file).sort()).toEqual(['android', 'ios'])
    for (const phone of ['ios', 'android']) {
      expect(Object.keys(file[phone]).sort(), phone).toEqual(['build', 'version'])
      expect(file[phone].version, phone).toMatch(/^\d+\.\d+\.\d+$/)
      expect(Number.isSafeInteger(file[phone].build) && file[phone].build > 0, `${phone} build`).toBe(true)
    }
  })

  it('is never reused from a cache without asking again', () => {
    expect(read('_headers')).toMatch(/^\/app-version\.json\n {2}Cache-Control: no-cache$/m)
  })
})
