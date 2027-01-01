import { APP_STORE_URL, PLAY_STORE_URL } from '@/lib/stores'

interface StoreButtonsProps {
  /** Centre the buttons (Get the app, Pricing). */
  center?: boolean
  /** Smaller buttons for the bottom of every page. */
  size?: 'lg' | 'sm'
  /** Which store stands first; the App Store unless the visitor is on an Android phone (Get the app). */
  first?: 'apple' | 'google'
  /** Override for tests; defaults to the constant in src/lib/stores.ts. */
  playStoreUrl?: string | null
}

// The official store badges, unaltered (Apple: developer.apple.com badge artwork; Google: play.google.com badges,
// trimmed of its transparent margin). Both are drawn at the same height, as the stores' guidelines ask.
// If PLAY_STORE_URL is null, Google Play shows as "coming soon" (badge shown, not a link).
// The large buttons carry a QR code under each badge for visitors on a computer or tablet. Below 768 px (phones) they
// are hidden, since a phone visitor just taps the badge; 768 px is written out because this site's md is 1200 px.
// The codes are files in public/qr/, drawn from the addresses in src/lib/stores.ts and checked against them by
// src/test/store-qr.test.ts.
// Where the codes show, the badge columns sit 12rem apart so the clear space between the two 112 px codes is more than
// twice a code's width: a phone camera aimed at one code doesn't catch the other.
export default function StoreButtons({ center = false, size = 'lg', first = 'apple', playStoreUrl = PLAY_STORE_URL }: StoreButtonsProps) {
  const h = size === 'lg' ? 'h-12 sm:h-14' : 'h-10'
  const showQr = size === 'lg'

  const qr = (src: string, store: string, label: string) =>
    showQr ? (
      <span className="hidden min-[768px]:flex flex-col items-center mt-3" data-testid="store-qr">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={`QR code for The Skate Workshop on ${store}`} width={112} height={112} className="rounded-md" />
        <span className="mt-2 text-[11px] uppercase tracking-widest text-white/50">{label}</span>
      </span>
    ) : null

  const apple = (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/badges/app-store.svg" alt="Download on the App Store" className={`${h} w-auto`} />
  )
  const play = (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/badges/google-play.png" alt="Get it on Google Play" className={`${h} w-auto`} />
  )

  const appStore = (
    <div key="apple" className="flex flex-col items-center">
      <a
        href={APP_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block rounded-lg hover:opacity-90 transition-opacity"
      >
        {apple}
      </a>
      {qr('/qr/app-store.svg', 'the App Store', 'Scan for the App Store')}
    </div>
  )
  const googlePlay = playStoreUrl ? (
    <div key="google" className="flex flex-col items-center">
      <a
        href={playStoreUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block rounded-lg hover:opacity-90 transition-opacity"
      >
        {play}
      </a>
      {qr('/qr/google-play.svg', 'Google Play', 'Scan for Google Play')}
    </div>
  ) : (
    <span key="google" aria-disabled="true" className="inline-flex flex-col items-center cursor-default select-none">
      {play}
      <span className="mt-1 text-[11px] uppercase tracking-widest text-white/50">Coming soon</span>
    </span>
  )

  return (
    <div
      className={`flex flex-wrap items-start gap-3 ${showQr ? 'min-[768px]:gap-x-48' : ''} ${center ? 'justify-center' : ''}`}
      data-testid="store-buttons"
    >
      {first === 'google' ? [googlePlay, appStore] : [appStore, googlePlay]}
    </div>
  )
}
