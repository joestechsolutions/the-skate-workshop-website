import { Metadata } from 'next'
import Link from 'next/link'
import StoreButtons from '@/components/StoreButtons'
import { CLIP_RULES, SMALL_PRINT, TIERS } from '@/lib/pricing-launch'

// Version B, the LAUNCH page. DRAFT: waits for Willy's yes and for the paid plans to be live in the app.
// The words and their sources in the Paywall plan: src/lib/pricing-launch.ts.
export const metadata: Metadata = {
  title: 'Pricing | The Skate Workshop',
  description: 'Free, Willy’s Club at $19.99 a month, and Willy Reviews at $39.99 or 3 for $99.99.',
  robots: { index: false, follow: false },
}

export default function PricingPage() {
  return (
    <div className="pt-20">
      <section className="section-spacing-lg border-b border-white/10">
        <div className="section-container">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-white/60 uppercase tracking-widest text-sm mb-8">PRICING</p>
            <h1 className="text-display-xl font-heading text-white mb-12">
              FREE, OR <span className="text-brand-primary">MORE WILLY</span>
            </h1>
            <p className="text-body-lg text-white/70 mb-16 max-w-xl mx-auto">
              The app stays free. Pay only for Willy’s time: a weekly call in his Club, or a review of one clip.
            </p>
            <StoreButtons center />
          </div>
        </div>
      </section>

      <section className="section-spacing-lg border-b border-white/10" data-testid="tiers">
        <div className="section-container">
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {TIERS.map((tier, index) => (
              <div
                key={tier.name}
                className={`rounded-2xl p-8 border-2 ${index === 1 ? 'border-brand-primary' : 'border-white/10'}`}
              >
                <h2 className="text-h4 font-heading text-white mb-2">{tier.name}</h2>
                <p className="text-h3 font-heading text-brand-primary mb-4">{tier.price}</p>
                <p className="text-body-sm text-white/60 mb-8">{tier.note}</p>
                <ul className="space-y-4">
                  {tier.items.map((item) => (
                    <li key={item} className="flex items-start text-body-sm text-white/70">
                      <span className="text-brand-primary mr-3" aria-hidden="true">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-spacing-lg border-b border-white/10" data-testid="clip-rules">
        <div className="section-container">
          <p className="text-white/60 uppercase tracking-widest text-sm mb-8">Your clips</p>
          <h2 className="text-h2 font-heading text-white mb-12 md:mb-20">
            The <span className="text-brand-primary">90-day</span> rule
          </h2>
          <div className="grid md:grid-cols-2 gap-10 md:gap-12 max-w-5xl">
            {CLIP_RULES.map((line) => (
              <p key={line} className="border-l-2 border-brand-primary pl-6 text-body-sm text-white/70">
                {line}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="section-spacing-lg border-b border-white/10" data-testid="small-print">
        <div className="section-container">
          <ul className="space-y-3 max-w-3xl">
            {SMALL_PRINT.map((line) => (
              <li key={line} className="text-body-sm text-white/60">{line}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-spacing-lg" data-testid="for-coaches">
        <div className="section-container">
          <div className="max-w-3xl">
            <p className="text-white/60 uppercase tracking-widest text-sm mb-8">For coaches</p>
            <h2 className="text-h2 font-heading text-white mb-8">
              Coaches: <span className="text-brand-primary">talk to us</span>
            </h2>
            <Link href="/coaches" className="btn-secondary inline-block">
              Talk to us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
