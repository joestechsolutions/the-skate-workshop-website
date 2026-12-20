import { CAPACITY_LINE } from '@/lib/capacity'
import { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import WhatToExpect from '@/components/WhatToExpect'

export const metadata: Metadata = {
  title: 'Features | The Skate Workshop',
  description: 'Video analysis. Trick tracking. Built for skaters.',
}

export default function FeaturesPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="section-spacing-lg border-b border-white/10">
        <div className="section-container">
          <p className="text-white/60 uppercase tracking-widest text-sm mb-8">How I can help you</p>

          <h1 className="text-display-xl font-heading text-white mb-12 max-w-6xl">
            Professional tools to <span className="text-brand-primary">accelerate your progress</span>
          </h1>

          <p className="text-body-lg text-white/70 max-w-2xl">
            I've spent years figuring out what really helps skaters grow. These are the tools and features I'm most excited to share with you.
          </p>
        </div>
      </section>

      {/* Who gives feedback, and the limits (Joe, 2026-12-15) */}
      <WhatToExpect />

      {/* Feature 1: VIDEO ANALYSIS */}
      <section className="section-spacing-lg border-b border-white/10">
        <div className="section-container">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-display font-heading text-white mb-8">
                Expert <span className="text-brand-primary">video analysis</span>
              </h2>
              <p className="text-body text-white/70 mb-8">
                Send your clips to your coach and get specific feedback on your technique. Your coach can slow down the part that matters, draw on your video, and answer with a voice note.
              </p>
              <p className="text-body-sm text-white/50">
                Slow motion playback • Drawing tools • Voice notes from your coach
              </p>
              <p className="text-body-sm text-white/40 mt-6" data-testid="capacity-line">{CAPACITY_LINE}</p>
            </div>

            {/* The app's own drawing screen, from an iPhone */}
            <div className="flex justify-center">
              <Image
                src="/images/app/coach-markup.webp"
                alt="A coach drawing a circle and arrows on a skater's clip in the app, with Send at the top"
                width={600}
                height={1216}
                sizes="(min-width: 768px) 300px, 70vw"
                className="w-[70%] max-w-[300px] h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Feature 2: TRACK PROGRESS */}
      <section className="section-spacing-lg border-b border-white/10">
        <div className="section-container">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            {/* The app's own trick list, from an iPhone */}
            <div className="order-2 md:order-1 flex justify-center">
              <Image
                src="/images/app/tricks.webp"
                alt="The app's trick list: 137 tricks, with landed and working on counts"
                width={600}
                height={1216}
                sizes="(min-width: 768px) 300px, 70vw"
                className="w-[70%] max-w-[300px] h-auto"
              />
            </div>

            <div className="order-1 md:order-2">
              <h2 className="text-display font-heading text-white mb-8">
                Track your <span className="text-brand-primary">progress</span>
              </h2>
              <p className="text-body text-white/70 mb-8">
                Keep track of your progress! With 137 tricks to work on, you can mark what you're working on and what you've landed, and see how much you've improved over time. It's really motivating to look back and see how far you've come.
              </p>
              <p className="text-body-sm text-white/50">
                Your trick list • Progress tracking • Celebrate your wins
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature 3: BATTLE MODE */}
      <section className="section-spacing-lg border-b border-white/10">
        <div className="section-container">
          <div className="max-w-3xl">
            <div>
              <p className="text-brand-primary uppercase tracking-widest text-sm mb-4">Coming soon</p>
              <h2 className="text-display font-heading text-white mb-8">
                Challenge <span className="text-brand-primary">your friends</span>
              </h2>
              <p className="text-body text-white/70 mb-8">
                Games of SKATE with your friends are on the way. Today you can already share a clip with your crew and cheer each other on.
              </p>
              <p className="text-body-sm text-white/50">
                Games of SKATE (coming soon) • Share clips with your crew
              </p>
            </div>

            {/* No picture until the game exists */}
          </div>
        </div>
      </section>

      {/* ALL FEATURES GRID */}
      <section className="section-spacing-lg border-b border-white/10">
        <div className="section-container">
          <h2 className="text-h2 font-heading text-white mb-20 text-center">
            Plus lots of other <span className="text-brand-primary">helpful features</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="border-l-2 border-brand-primary pl-6">
              <h3 className="text-h4 font-heading text-white mb-3">Chat with Your Coach</h3>
              <p className="text-body-sm text-white/60">
                Message your coach in the app when you have questions. The conversation is just between the two of you.
              </p>
            </div>

            <div className="border-l-2 border-brand-primary pl-6">
              <h3 className="text-h4 font-heading text-white mb-3">Progress Reports <span className="text-brand-primary text-sm uppercase tracking-widest">Coming soon</span></h3>
              <p className="text-body-sm text-white/60">
                Share your progress with parents and sponsors.
              </p>
            </div>

            <div className="border-l-2 border-brand-primary pl-6">
              <h3 className="text-h4 font-heading text-white mb-3">Daily Motivation <span className="text-brand-primary text-sm uppercase tracking-widest">Coming soon</span></h3>
              <p className="text-body-sm text-white/60">
                Fun challenges and goals to keep you excited about skating every day.
              </p>
            </div>

            <div className="border-l-2 border-brand-primary pl-6">
              <h3 className="text-h4 font-heading text-white mb-3">For Coaches Too</h3>
              <p className="text-body-sm text-white/60">
                If you coach multiple skaters, you can track all their progress in one place.
              </p>
            </div>

            <div className="border-l-2 border-brand-primary pl-6">
              <h3 className="text-h4 font-heading text-white mb-3">Learning Path</h3>
              <p className="text-body-sm text-white/60">
                Each trick shows the tricks to learn first, so you know what to work on next.
              </p>
            </div>

            <div className="border-l-2 border-brand-primary pl-6">
              <h3 className="text-h4 font-heading text-white mb-3">Works Anywhere</h3>
              <p className="text-body-sm text-white/60">
                No signal at the park? Your clip waits and sends when you're back online.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-spacing-lg">
        <div className="section-container text-center">
          <p className="text-white/60 uppercase tracking-widest text-sm mb-8">Excited to get started?</p>

          <h2 className="text-display font-heading text-white mb-12 max-w-5xl mx-auto">
            Ready to <span className="text-brand-primary">level up</span>?
          </h2>

          <Link href="/download" className="btn-primary text-lg px-16 py-6 inline-block">
            Get the app
          </Link>
        </div>
      </section>
    </div>
  )
}
