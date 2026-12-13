import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import StoreButtons from '../components/StoreButtons'
import { APP_STORE_URL, PLAY_STORE_URL } from '../lib/stores'

describe('StoreButtons', () => {
  it('links the App Store button to the public App Store page', () => {
    render(<StoreButtons />)
    const link = screen.getByText('App Store').closest('a')
    expect(link?.getAttribute('href')).toBe('https://apps.apple.com/us/app/the-skate-workshop/id6755618537')
    expect(link?.getAttribute('href')).toBe(APP_STORE_URL)
    expect(link?.getAttribute('rel')).toContain('noopener')
  })

  it('ships with Google Play switched off: no Play link anywhere', () => {
    // Turning it on is one line in src/lib/stores.ts; until Google publishes it stays null.
    expect(PLAY_STORE_URL).toBeNull()
  })

  it('shows Google Play as a greyed "coming soon" that is not a link while there is no Play address', () => {
    const { container } = render(<StoreButtons playStoreUrl={null} />)
    expect(screen.getByText('Coming soon to')).toBeTruthy()
    expect(screen.getByText('Google Play').closest('a')).toBeNull()
    expect(container.querySelectorAll('a')).toHaveLength(1)
  })

  it('turns Google Play into a link once the address is set', () => {
    const url = 'https://play.google.com/store/apps/details?id=com.theskateworkshop.v3'
    render(<StoreButtons playStoreUrl={url} />)
    expect(screen.getByText('Google Play').closest('a')?.getAttribute('href')).toBe(url)
    expect(screen.queryByText('Coming soon to')).toBeNull()
  })
})
