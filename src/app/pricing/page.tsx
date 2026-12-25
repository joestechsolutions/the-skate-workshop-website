import { Metadata } from 'next'
import Link from 'next/link'
import StoreButtons from '@/components/StoreButtons'
import WhatToExpect from '@/components/WhatToExpect'
import { ESTIMATE, FREE_TODAY, LIMITS, WHAT_CHANGES, WHY_PAID } from '@/lib/pricing'

// Version A, "Free today, paid plans coming" (Joe, 2026-12-20). The words and where each was checked: src/lib/pricing.ts.
// The launch version with the plan's prices waits for Willy's yes and is not on main. The old draft at
// ./page.launch.tsx.hold has out-of-date plans and prices: do not restore it as is.
export const metadata: Metadata = {
  title: 'Pricing | The Skate Workshop',
  description: 'The Skate Workshop app is free in early access. What is free, the limits for now, and what will change when paid plans start.',
  robots: { index: false, follow: false },
}

export default function PricingPage() {
  return (
    <div className="pt-20">
      <section className="section-spacing-lg border-b border-white/10">
        <div className="section-container">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-white/60 uppercase tracking-widest text-sm mb-8">PRICING · EARLY ACCESS</p>
            <h1 className="text-display-xl font-heading text-white mb-12">
              FREE <span className="text-brand-primary">TODAY</span>
            </h1>
            <p className="text-body-lg text-white/70 mb-16 max-w-xl mx-auto">
              The app is in early access, and it is free to use. Some things have limits while we learn how much data
              the app uses. Paid plans are coming.
            </p>
            <StoreButtons center />
          </div>
        </div>
      </section>

      <section className="section-spacing-lg border-b border-white/10" data-testid="free-today">
        <div className="section-container">
          <p className="text-white/60 uppercase tracking-widest text-sm mb-8">Everything on the Free today list stays free</p>
          <h2 className="text-h2 font-heading text-white mb-12 md:mb-20">
            What you get <span className="text-brand-primary">free</span>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-12 max-w-5xl">
            {FREE_TODAY.map((item) => (
              <div key={item.title} className="border-l-2 border-brand-primary pl-6">
                <h3 className="text-h4 font-heading text-white mb-3">{item.title}</h3>
                <p className="text-body-sm text-white/60">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-spacing-lg border-b border-white/10" data-testid="limits">
        <div className="section-container">
          <div className="grid md:grid-cols-2 gap-16 max-w-5xl">
            <div>
              <p className="text-white/60 uppercase tracking-widest text-sm mb-8">Early access</p>
              <h2 className="text-h2 font-heading text-white mb-8">
                The limits <span className="text-brand-primary">for now</span>
              </h2>
              <ul className="space-y-4">
                {LIMITS.map((line) => (
                  <li key={line} className="flex items-start text-body text-white/70">
                    <span className="text-brand-primary mr-3" aria-hidden="true">—</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-white/60 uppercase tracking-widest text-sm mb-8">Paid plans</p>
              <h2 className="text-h2 font-heading text-white mb-8">
                Why they are <span className="text-brand-primary">coming</span>
              </h2>
              <p className="text-body text-white/70 mb-8">{WHY_PAID}</p>
              <div className="border-2 border-white/10 rounded-2xl p-6" data-testid="estimate">
                <p className="text-brand-primary uppercase tracking-widest text-sm mb-3">Estimate, not a price</p>
                <p className="text-body text-white/80">{ESTIMATE}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-spacing-lg border-b border-white/10" data-testid="what-changes">
        <div className="section-container">
          <p className="text-white/60 uppercase tracking-widest text-sm mb-8">When paid plans start</p>
          <h2 className="text-h2 font-heading text-white mb-12 md:mb-20">
            What will <span className="text-brand-primary">change</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-10 md:gap-12 max-w-5xl">
            {WHAT_CHANGES.map((line) => (
              <p key={line} className="border-l-2 border-brand-primary pl-6 text-body-sm text-white/70">
                {line}
              </p>
            ))}
          </div>
          <p className="text-body text-white mt-16 max-w-3xl">Nothing is charged unless you choose a plan.</p>
        </div>
      </section>

      <WhatToExpect />

      <section className="section-spacing-lg" data-testid="for-coaches">
        <div className="section-container">
          <div className="max-w-3xl">
            <p className="text-white/60 uppercase tracking-widest text-sm mb-8">For coaches</p>
            <h2 className="text-h2 font-heading text-white mb-8">
              Coaches: <span className="text-brand-primary">talk to us</span>
            </h2>
            <p className="text-body text-white/70 mb-8">
              The app is free for coaches today too. If you coach and want to run your crew here, tell us about yourself.
            </p>
            <Link href="/coaches" className="btn-secondary inline-block">
              Talk to us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
