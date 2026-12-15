import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import StoreButtons from '../components/StoreButtons'
import { APP_STORE_URL, PLAY_STORE_URL } from '../lib/stores'

describe('StoreButtons', () => {
  it('shows the official App Store badge, linked to the public App Store page', () => {
    render(<StoreButtons />)
    const badge = screen.getByAltText('Download on the App Store')
    expect(badge.getAttribute('src')).toBe('/badges/app-store.svg')
    const link = badge.closest('a')
    expect(link?.getAttribute('href')).toBe('https://apps.apple.com/us/app/the-skate-workshop/id6755618537')
    expect(link?.getAttribute('href')).toBe(APP_STORE_URL)
    expect(link?.getAttribute('rel')).toContain('noopener')
  })

  it('links the official Google Play badge to the public Play page by default', () => {
    expect(PLAY_STORE_URL).toBe('https://play.google.com/store/apps/details?id=com.theskateworkshop.v3')
    render(<StoreButtons />)
    const link = screen.getByAltText('Get it on Google Play').closest('a')
    expect(link?.getAttribute('href')).toBe(PLAY_STORE_URL)
    expect(link?.getAttribute('rel')).toContain('noopener')
    expect(screen.queryByText('Coming soon')).toBeNull()
  })

  it('shows the Google Play badge as "coming soon", not a link, while there is no Play address', () => {
    const { container } = render(<StoreButtons playStoreUrl={null} />)
    expect(screen.getByText('Coming soon')).toBeTruthy()
    const badge = screen.getByAltText('Get it on Google Play')
    expect(badge.getAttribute('src')).toBe('/badges/google-play.png')
    expect(badge.closest('a')).toBeNull()
    expect(container.querySelectorAll('a')).toHaveLength(1)
  })

  it('links the Google Play badge once the address is set', () => {
    const url = 'https://play.google.com/store/apps/details?id=com.theskateworkshop.v3'
    render(<StoreButtons playStoreUrl={url} />)
    expect(screen.getByAltText('Get it on Google Play').closest('a')?.getAttribute('href')).toBe(url)
    expect(screen.queryByText('Coming soon')).toBeNull()
  })
})
