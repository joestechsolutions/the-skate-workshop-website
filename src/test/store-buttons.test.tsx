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

describe('StoreButtons QR codes', () => {
  it('puts a labelled QR code under each badge, hidden on phones', () => {
    render(<StoreButtons />)
    const apple = screen.getByAltText('QR code for The Skate Workshop on the App Store')
    expect(apple.getAttribute('src')).toBe('/qr/app-store.svg')
    expect(screen.getByText('Scan for the App Store')).toBeTruthy()
    const play = screen.getByAltText('QR code for The Skate Workshop on Google Play')
    expect(play.getAttribute('src')).toBe('/qr/google-play.svg')
    expect(screen.getByText('Scan for Google Play')).toBeTruthy()
    for (const wrap of screen.getAllByTestId('store-qr')) {
      expect(wrap.className).toContain('hidden')
      expect(wrap.className).toContain('min-[768px]:flex')
    }
  })

  it('spaces the badge columns wide apart where the codes show, so one code can be scanned alone', () => {
    render(<StoreButtons />)
    expect(screen.getByTestId('store-buttons').className).toContain('min-[768px]:gap-x-48')
  })

  it('keeps the small footer buttons close together', () => {
    render(<StoreButtons size="sm" />)
    expect(screen.getByTestId('store-buttons').className).not.toContain('gap-x-48')
  })

  it('shows no QR code in the small footer buttons', () => {
    render(<StoreButtons size="sm" />)
    expect(screen.queryAllByTestId('store-qr')).toHaveLength(0)
  })

  it('shows no Google Play QR code while Google Play is "coming soon"', () => {
    render(<StoreButtons playStoreUrl={null} />)
    expect(screen.getAllByTestId('store-qr')).toHaveLength(1)
    expect(screen.queryByAltText('QR code for The Skate Workshop on Google Play')).toBeNull()
  })
})
