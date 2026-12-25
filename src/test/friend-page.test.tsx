import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import FriendPage, { metadata } from '../app/friend/page'
import { friendDeepLink } from '../lib/friend-link'

// A code as the server makes it (the app's 0105: a random uuid without its dashes).
const CODE = '0f3a9c417d2e4b8895d1c6e07ab2f431'
const page = async (k?: string | string[]) =>
  render(await FriendPage({ searchParams: Promise.resolve(k === undefined ? {} : { k }) }))

describe('friendDeepLink', () => {
  it('opens the app on that link, by the parameter the app reads', () => {
    expect(friendDeepLink(CODE)).toBe(`skateworkshop://friend?k=${CODE}`)
  })
  it.each([undefined, '', CODE.slice(1), `${CODE}0`, `${CODE.slice(1)}g`, `${CODE}&x=1`, '<script>alert(1)</script>', 'javascript:alert(1)', [CODE, CODE]])(
    'makes nothing of %j',
    (raw) => {
      expect(friendDeepLink(raw)).toBeNull()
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
