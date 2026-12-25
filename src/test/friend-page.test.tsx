import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import FriendPage, { metadata } from '../app/friend/page'
import { friendCode, friendDeepLink } from '../lib/friend-link'

// A code as the server makes it (the app's 0105: a random uuid without its dashes).
const CODE = '0f3a9c417d2e4b8895d1c6e07ab2f431'
const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 26_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.1 Mobile/15E148 Safari/604.1'
const ANDROID = 'Mozilla/5.0 (Linux; Android 16; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Mobile Safari/537.36'
// An iPad says this too, and so does an iPhone asked for the desktop site.
const MAC = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.1 Safari/605.1.15'
let agent: string | null = IPHONE
const touch = (points: number) => Object.defineProperty(navigator, 'maxTouchPoints', { value: points, configurable: true })
vi.mock('next/headers', () => ({ headers: async () => ({ get: (name: string) => (name === 'user-agent' ? agent : null) }) }))
beforeEach(() => {
  agent = IPHONE
  touch(0)
})
const page = async (k?: string | string[]) =>
  render(await FriendPage({ searchParams: Promise.resolve(k === undefined ? {} : { k }) }))

const SCHEME_LINK = `skateworkshop://friend?k=${CODE}`
const INTENT_LINK = `intent://friend?k=${CODE}#Intent;scheme=skateworkshop;package=com.theskateworkshop.v3;S.browser_fallback_url=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.theskateworkshop.v3;end`

describe('friendCode', () => {
  it('takes a whole code and nothing else', () => {
    expect(friendCode(CODE)).toBe(CODE)
    for (const raw of [undefined, '', CODE.slice(1), `${CODE}0`, `${CODE.slice(1)}g`, `${CODE}&x=1`, '<script>alert(1)</script>', 'javascript:alert(1)', [CODE, CODE]])
      expect(friendCode(raw)).toBeNull()
  })
})

// Any app may claim `skateworkshop://` and be handed the code, so the bare scheme is the exception: only where there is
// no other way. Everywhere else the address names our package, or there is none.
describe('friendDeepLink', () => {
  it.each([
    ['iPhone', IPHONE, SCHEME_LINK],
    ['an app on an iPhone', 'Mozilla/5.0 (iPhone; CPU iPhone OS 26_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Instagram 400.0', SCHEME_LINK],
    ['iPad', 'Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X) AppleWebKit/605.1.15', SCHEME_LINK],
    ['iPod', 'Mozilla/5.0 (iPod touch; CPU iPhone OS 12_0 like Mac OS X) AppleWebKit/604.1', SCHEME_LINK],
    ['Android', ANDROID, INTENT_LINK],
    ['Android in desktop mode', 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36', INTENT_LINK],
    ['Firefox on Android', 'Mozilla/5.0 (Android 16; Mobile; rv:145.0) Gecko/145.0 Firefox/145.0', INTENT_LINK],
    ['Android that also says iPhone', 'Mozilla/5.0 (Linux; Android 6.0) AppleWebKit/537.36 (KHTML, like iPhone Mac OS X) Mobile', INTENT_LINK],
    ['a Mac', MAC, null],
    ['Windows', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36', null],
    ['something unknown', 'curl/8.17.0', null],
    ['nothing at all', null, null],
  ])('%s', (_name, userAgent, link) => {
    expect(friendDeepLink(CODE, userAgent)).toBe(link)
  })
  it('without the app the code goes nowhere: Google Play is opened without it', () => {
    expect(INTENT_LINK.split('S.browser_fallback_url=')[1]).not.toContain(CODE)
  })
})

describe('FriendPage', () => {
  it('one button opens the app, and the code is nowhere to be read', async () => {
    const { container } = await page(CODE)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('PLAY A GAME OF SKATE')
    expect(screen.getByRole('link', { name: 'Open in the app' })).toHaveAttribute('href', `skateworkshop://friend?k=${CODE}`)
    expect(container.textContent).not.toContain(CODE)
    expect(container.innerHTML.split(CODE)).toHaveLength(2)
  })
  it('on Android the button names our app', async () => {
    agent = ANDROID
    const { container } = await page(CODE)
    expect(screen.getByRole('link', { name: 'Open in the app' }).getAttribute('href')).toMatch(/^intent:\/\/friend\?k=.*;package=com\.theskateworkshop\.v3;/)
    expect(container.innerHTML).not.toContain('skateworkshop://')
  })
  it('an iPad says it is a Mac: the page itself sees that it is touched, and has the button', async () => {
    agent = MAC
    touch(5)
    await page(CODE)
    expect(screen.getByRole('link', { name: 'Open in the app' })).toHaveAttribute('href', SCHEME_LINK)
  })
  it.each([['a Mac', MAC], ['no user agent', null]])('%s: no app link, the two stores, and where to open it', async (_name, userAgent) => {
    agent = userAgent
    await page(CODE)
    expect(screen.queryByRole('link', { name: 'Open in the app' })).toBeNull()
    expect(document.querySelector('a[href^="skateworkshop"], a[href^="intent"]')).toBeNull()
    expect(screen.getByText('Open this link on your phone.')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Download on the App Store' })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Get it on Google Play' })).toBeInTheDocument()
  })
  it('has both stores for who has no app yet, and says to come back', async () => {
    await page(CODE)
    expect(screen.getByRole('img', { name: 'Download on the App Store' })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Get it on Google Play' })).toBeInTheDocument()
    expect(screen.getByText(/Then open this link again on your phone/)).toBeInTheDocument()
  })
  it.each([undefined, 'half-a-code'])('a link that is cut off (%j): no button that leads nowhere, and what to do', async (k) => {
    const { container } = await page(k)
    expect(screen.queryByRole('link', { name: 'Open in the app' })).toBeNull()
    expect(screen.queryByText('Open this link on your phone.')).toBeNull()
    expect(screen.getByText('This link is not complete. Ask your friend to send it again.')).toBeInTheDocument()
    expect(container.innerHTML).not.toContain('half-a-code')
  })
  it('is kept out of search, and its address, which holds the code, goes to no other page', () => {
    expect(metadata.robots).toEqual({ index: false, follow: false })
    expect(metadata.referrer).toBe('no-referrer')
  })
})
