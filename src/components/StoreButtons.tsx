import { APP_STORE_URL, PLAY_STORE_URL } from '@/lib/stores'

interface StoreButtonsProps {
  /** Centre the buttons (Get the app, Pricing). */
  center?: boolean
  /** Smaller buttons for the bottom of every page. */
  size?: 'lg' | 'sm'
  /** Override for tests; defaults to the constant in src/lib/stores.ts. */
  playStoreUrl?: string | null
}

// The App Store button and the Google Play button (greyed "coming soon" until PLAY_STORE_URL is set).
export default function StoreButtons({ center = false, size = 'lg', playStoreUrl = PLAY_STORE_URL }: StoreButtonsProps) {
  const box =
    size === 'lg'
      ? 'flex-1 sm:flex-none min-w-[9rem] sm:min-w-[11rem] px-4 sm:px-5 py-2.5 rounded-xl'
      : 'min-w-[9.5rem] px-4 py-2 rounded-lg'
  const big = size === 'lg' ? 'text-xl' : 'text-base'
  const small = size === 'lg' ? 'text-xs' : 'text-[11px]'

  return (
    <div className={`flex flex-wrap gap-3 ${center ? 'justify-center' : ''}`}>
      <a
        href={APP_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`${box} inline-flex flex-col justify-center bg-black text-white border border-white/80 hover:border-white hover:bg-white/5 transition-colors leading-tight`}
      >
        <span className={small}>Download on the</span>
        <span className={`${big} font-semibold`}>App Store</span>
      </a>

      {playStoreUrl ? (
        <a
          href={playStoreUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${box} inline-flex flex-col justify-center bg-black text-white border border-white/80 hover:border-white hover:bg-white/5 transition-colors leading-tight`}
        >
          <span className={small}>Get it on</span>
          <span className={`${big} font-semibold`}>Google Play</span>
        </a>
      ) : (
        <span
          aria-disabled="true"
          className={`${box} inline-flex flex-col justify-center text-white/45 border border-white/20 leading-tight cursor-default select-none`}
        >
          <span className={small}>Coming soon to</span>
          <span className={`${big} font-semibold`}>Google Play</span>
        </span>
      )}
    </div>
  )
}
