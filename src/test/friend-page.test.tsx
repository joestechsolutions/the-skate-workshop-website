import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import FriendPage, { metadata } from '../app/friend/page'
import { friendDeepLink } from '../lib/friend-link'

// A code as the server makes it (the app's 0105: a random uuid without its dashes).
const CODE = '0f3a9c417d2e4b8895d1c6e07ab2f431'
const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 26_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.1 Mobile/15E148 Safari/604.1'
const ANDROID = 'Mozilla/5.0 (Linux; Android 16; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Mobile Safari/537.36'
let agent: string | null = IPHONE
vi.mock('next/headers', () => ({ headers: async () => ({ get: (name: string) => (name === 'user-agent' ? agent : null) }) }))
beforeEach(() => {
  agent = IPHONE
})
const page = async (k?: string | string[]) =>
  render(await FriendPage({ searchParams: Promise.resolve(k === undefined ? {} : { k }) }))

describe('friendDeepLink', () => {
  it('opens the app on that link, by the parameter the app reads', () => {
    expect(friendDeepLink(CODE, IPHONE)).toBe(`skateworkshop://friend?k=${CODE}`)
    expect(friendDeepLink(CODE, null)).toBe(`skateworkshop://friend?k=${CODE}`)
  })
  // Any app on an Android phone may claim `skateworkshop://`. The package names ours: no other app can be handed the code.
  it('on Android only our app is asked, and without it the code goes nowhere: Google Play', () => {
    const link = friendDeepLink(CODE, ANDROID)!
    expect(link).toBe(
      `intent://friend?k=${CODE}#Intent;scheme=skateworkshop;package=com.theskateworkshop.v3;S.browser_fallback_url=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.theskateworkshop.v3;end`,
    )
    expect(link.split('S.browser_fallback_url=')[1]).not.toContain(CODE)
  })
  it.each([undefined, '', CODE.slice(1), `${CODE}0`, `${CODE.slice(1)}g`, `${CODE}&x=1`, '<script>alert(1)</script>', 'javascript:alert(1)', [CODE, CODE]])(
    'makes nothing of %j',
    (raw) => {
      expect(friendDeepLink(raw, IPHONE)).toBeNull()
      expect(friendDeepLink(raw, ANDROID)).toBeNull()
    },
  )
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
  it('has both stores for who has no app yet, and says to come back', async () => {
    await page(CODE)
    expect(screen.getByRole('img', { name: 'Download on the App Store' })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Get it on Google Play' })).toBeInTheDocument()
    expect(screen.getByText(/Then come back to this page and tap Open in the app/)).toBeInTheDocument()
  })
  it.each([undefined, 'half-a-code'])('a link that is cut off (%j): no button that leads nowhere, and what to do', async (k) => {
    const { container } = await page(k)
    expect(screen.queryByRole('link', { name: 'Open in the app' })).toBeNull()
    expect(screen.getByText('This link is not complete. Ask your friend to send it again.')).toBeInTheDocument()
    expect(container.innerHTML).not.toContain('half-a-code')
  })
  it('is kept out of search, and its address, which holds the code, goes to no other page', () => {
    expect(metadata.robots).toEqual({ index: false, follow: false })
    expect(metadata.referrer).toBe('no-referrer')
  })
})
