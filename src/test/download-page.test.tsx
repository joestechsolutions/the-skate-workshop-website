import { afterEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import DownloadPage from '../app/download/page'
import { APP_STORE_URL, PLAY_STORE_URL } from '../lib/stores'

// Joe, 2026-12-26: "It's confusing for the iPhone which version is the latest and what should be use if you need it from
// TestFlight or the App Store. Make this simple". One page, two store buttons, one line.
const phone = { ua: '' as string | null }
vi.mock('next/headers', () => ({ headers: async () => ({ get: (name: string) => (name.toLowerCase() === 'user-agent' ? phone.ua : null) }) }))

const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1'
const ANDROID = 'Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36'
const COMPUTER = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Safari/605.1.15'

const draw = async (ua: string | null) => {
  phone.ua = ua
  return render(await DownloadPage())
}
const storeLinks = () => screen.getAllByRole('link').map((link) => link.getAttribute('href'))

afterEach(() => {
  phone.ua = ''
})

describe('Get the app', () => {
  it('says what it is, has the two store buttons, and one line for who has it already', async () => {
    await draw(COMPUTER)
    expect(screen.getByRole('heading', { level: 1 }).textContent?.toLowerCase()).toBe('get the skate workshop')
    expect(storeLinks()).toEqual([APP_STORE_URL, PLAY_STORE_URL])
    expect(screen.getByText('Already have it? Updates come by themselves.')).toBeTruthy()
  })

  it('no second way to install: no TestFlight, no pass code, no invitation, no file, nothing to fill in', async () => {
    const { container } = await draw(IPHONE)
    expect(container.textContent).not.toMatch(/testflight|early access|beta|pass ?code|invit|\bfile\b|apk/i)
    expect(container.querySelector('input, form, button')).toBeNull()
  })

  it.each([
    ['an iPhone', IPHONE, [APP_STORE_URL, PLAY_STORE_URL]],
    ['an Android phone', ANDROID, [PLAY_STORE_URL, APP_STORE_URL]],
    ['a computer', COMPUTER, [APP_STORE_URL, PLAY_STORE_URL]],
    ['a browser that does not say', null, [APP_STORE_URL, PLAY_STORE_URL]],
  ])('on %s its own store is first', async (_what, ua, order) => {
    await draw(ua)
    expect(storeLinks()).toEqual(order)
  })
})
