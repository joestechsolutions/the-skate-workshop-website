import { Metadata } from 'next'
import StoreButtons from '@/components/StoreButtons'
import WhatToExpect from '@/components/WhatToExpect'

// The app is free to download (App Store since 2026-12-12, Google Play since 2026-12-15). No coaching prices are shown until the owner sets them
// (website refresh plan, choice 4, A). The old draft pricing page is kept at ./page.launch.tsx.hold and is not served.
export const metadata: Metadata = {
  title: 'Pricing | The Skate Workshop',
  description: 'The Skate Workshop app is free to download on the App Store and Google Play.',
  robots: { index: false, follow: false },
}

export default function PricingPage() {
  return (
    <div className="pt-20">
      <div className="section-container w-full">
        <div className="max-w-3xl mx-auto py-20 text-center">
          <p className="text-white/60 uppercase tracking-widest text-sm mb-8">
            PRICING
          </p>
          <h1 className="text-display-xl font-heading text-white mb-12">
            FREE TO <span className="text-brand-primary">DOWNLOAD</span>
          </h1>
          <p className="text-body text-white/70 mb-16 max-w-xl mx-auto">
            The app is free on the App Store and Google Play. After you sign up, tap Ask to join. A coach says yes before you see
            anything from the crew.
          </p>
          <StoreButtons center />
        </div>
      </div>

      <WhatToExpect />

      {/* PRICING SECTION: placeholder, nothing shown. Joe (2026-12-15) wants pricing "clear cut on the website" eventually.
          Add it here only once Joe and Willy have set the prices and the paid options are live in the app. The old
          draft at ./page.launch.tsx.hold has out-of-date plans and prices: do not restore it as is. */}
    </div>
  )
}
