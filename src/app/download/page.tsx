import { CAPACITY_LINE } from '@/lib/capacity'
import { Metadata } from 'next'
import StoreButtons from '@/components/StoreButtons'

// The app is on the App Store (2026-12-12). The pass code box and the waitlist form came off this page with the
// website refresh (plan choice 3): the people already on the list stay saved and nobody is emailed. Invited Android
// testers get the app from Google's test list, not from this page. Google Play shows "coming soon" until
// PLAY_STORE_URL is set (src/lib/stores.ts).
export const metadata: Metadata = {
  title: 'Get the app | The Skate Workshop',
  description: 'The Skate Workshop app is on the App Store. Google Play is coming soon.',
  robots: { index: false, follow: false },
}

export default function DownloadPage() {
  return (
    <div className="pt-20 min-h-screen flex items-center">
      <div className="section-container w-full">
        <div className="max-w-3xl mx-auto py-20 text-center">
          {/* Eyebrow */}
          <p className="text-white/60 uppercase tracking-widest text-sm mb-8">
            On the App Store now
          </p>

          {/* MASSIVE Headline */}
          <h1 className="text-display-xl font-heading text-white mb-12">
            GET THE <span className="text-brand-primary">APP</span>
          </h1>

          <StoreButtons center />

          <p className="text-body text-white/70 mt-12 max-w-xl mx-auto">
            After you sign up, tap Ask to join. A coach says yes before you see anything from the crew.
          </p>
          <p className="text-body-sm text-white/50 mt-4 max-w-xl mx-auto" data-testid="capacity-line">{CAPACITY_LINE}</p>
        </div>
      </div>
    </div>
  )
}
