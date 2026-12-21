import { describe, it, expect } from 'vitest'
import QRCode from 'qrcode'
import { APP_STORE_URL, PLAY_STORE_URL } from '../lib/stores'

// The QR codes under the store badges (public/qr/*.svg) are drawn from the addresses in src/lib/stores.ts.
// If an address changes, this test fails until the files are drawn again: run `npx vitest run -u src/test/store-qr.test.ts`.
// Error correction M, a 4-module quiet zone, black on white, so they scan on the site's dark background too.
const QR_OPTIONS = { type: 'svg', errorCorrectionLevel: 'M', margin: 4, color: { dark: '#000000', light: '#ffffff' } } as const

describe('store QR codes', () => {
  it('the App Store QR code holds exactly the App Store address', async () => {
    const svg = await QRCode.toString(APP_STORE_URL, QR_OPTIONS)
    await expect(svg).toMatchFileSnapshot('../../public/qr/app-store.svg')
  })

  it('the Google Play QR code holds exactly the Google Play address', async () => {
    expect(PLAY_STORE_URL).not.toBeNull()
    const svg = await QRCode.toString(PLAY_STORE_URL as string, QR_OPTIONS)
    await expect(svg).toMatchFileSnapshot('../../public/qr/google-play.svg')
  })
})
