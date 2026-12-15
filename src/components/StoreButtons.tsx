import { APP_STORE_URL, PLAY_STORE_URL } from '@/lib/stores'

interface StoreButtonsProps {
  /** Centre the buttons (Get the app, Pricing). */
  center?: boolean
  /** Smaller buttons for the bottom of every page. */
  size?: 'lg' | 'sm'
  /** Override for tests; defaults to the constant in src/lib/stores.ts. */
  playStoreUrl?: string | null
}

// The official store badges, unaltered (Apple: developer.apple.com badge artwork; Google: play.google.com badges,
// trimmed of its transparent margin). Both are drawn at the same height, as the stores' guidelines ask.
// If PLAY_STORE_URL is null, Google Play shows as "coming soon" (badge shown, not a link).
export default function StoreButtons({ center = false, size = 'lg', playStoreUrl = PLAY_STORE_URL }: StoreButtonsProps) {
  const h = size === 'lg' ? 'h-12 sm:h-14' : 'h-10'

  const apple = (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/badges/app-store.svg" alt="Download on the App Store" className={`${h} w-auto`} />
  )
  const play = (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/badges/google-play.png" alt="Get it on Google Play" className={`${h} w-auto`} />
  )

  return (
    <div className={`flex flex-wrap items-start gap-3 ${center ? 'justify-center' : ''}`}>
      <a
        href={APP_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block rounded-lg hover:opacity-90 transition-opacity"
      >
        {apple}
      </a>

      {playStoreUrl ? (
        <a
          href={playStoreUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-lg hover:opacity-90 transition-opacity"
        >
          {play}
        </a>
      ) : (
        <span aria-disabled="true" className="inline-flex flex-col items-center cursor-default select-none">
          {play}
          <span className="mt-1 text-[11px] uppercase tracking-widest text-white/50">Coming soon</span>
        </span>
      )}
    </div>
  )
}
