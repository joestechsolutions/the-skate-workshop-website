import { Metadata } from 'next'
import { headers } from 'next/headers'
import StoreButtons from '@/components/StoreButtons'

// Two store buttons and one line, nothing more (Joe, 2026-12-26: "Make this simple"). The app is on the App Store
// (2026-12-12) and Google Play (2026-12-15); the store links live in src/lib/stores.ts. No other way to install is named
// here. The page asks what the browser says it is, so an Android phone finds Google Play first.
export const metadata: Metadata = {
  title: 'Get the app | The Skate Workshop',
  description: 'The Skate Workshop app is on the App Store and Google Play.',
  robots: { index: false, follow: false },
}

export default async function DownloadPage() {
  const onAndroid = /android/i.test((await headers()).get('user-agent') ?? '')
  return (
    <div className="pt-20 min-h-screen flex items-center">
      <div className="section-container w-full">
        <div className="max-w-3xl mx-auto py-20 text-center">
          {/* The smaller size on a phone: at the large one "WORKSHOP" is wider than a 360 px page. */}
          <h1 className="text-display min-[480px]:text-display-xl font-heading text-white mb-12">
            GET THE <span className="text-brand-primary">SKATE WORKSHOP</span>
          </h1>

          <StoreButtons center first={onAndroid ? 'google' : 'apple'} />

          <p className="text-body text-white/70 mt-12 max-w-xl mx-auto">Already have it? Updates come by themselves.</p>
        </div>
      </div>
    </div>
  )
}
