import { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'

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

      {/* Feature 1: VIDEO ANALYSIS */}
      <section className="section-spacing-lg border-b border-white/10">
        <div className="section-container">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-display font-heading text-white mb-8">
                Expert <span className="text-brand-primary">video analysis</span>
              </h2>
              <p className="text-body text-white/70 mb-8">
                Send me your clips and I'll give you helpful, specific feedback to improve your technique. I'll slow down the part that matters, draw on your videos, and send you voice notes with tips that are just for you.
              </p>
              <p className="text-body-sm text-white/50">
                Slow motion playback • Drawing tools • Personal voice notes
              </p>
            </div>

            <div className="relative h-[500px] rounded-2xl overflow-hidden border border-white/10 group bg-surface">
              <Image
                src="/screen/app-annotation-screen.png"
                alt="The Skate Workshop App - Video Annotation Screen"
                fill
                className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </section>

      {/* Feature 2: TRACK PROGRESS */}
      <section className="section-spacing-lg border-b border-white/10">
        <div className="section-container">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div className="order-2 md:order-1 relative h-[500px] rounded-2xl overflow-hidden border border-white/10 group bg-surface">
              <Image
                src="/screen/progress-screen.png"
                alt="The Skate Workshop App - Progress Tracking Screen"
                fill
                className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
            </div>

            <div className="order-1 md:order-2">
              <h2 className="text-display font-heading text-white mb-8">
                Track your <span className="text-brand-primary">progress</span>
              </h2>
              <p className="text-body text-white/70 mb-8">
                We'll keep track of your progress together! With 137 tricks to work on, you can mark what you're working on and what you've landed, and see how much you've improved over time. It's really motivating to look back and see how far you've come.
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
          <div className="grid md:grid-cols-2 gap-20 items-center">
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

            <div className="relative h-[500px] rounded-2xl overflow-hidden border border-white/10 group bg-surface">
              <Image
                src="/screen/challenge.png"
                alt="The Skate Workshop App - Challenge Friends Screen"
                fill
                className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
            </div>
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
              <h3 className="text-h4 font-heading text-white mb-3">Chat with Me</h3>
              <p className="text-body-sm text-white/60">
                Message me directly whenever you have questions or need encouragement. I'm here to help!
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
            Join our community
          </Link>
        </div>
      </section>
    </div>
  )
}
