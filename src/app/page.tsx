import { CAPACITY_LINE } from '@/lib/capacity'
import Link from 'next/link'
import HeroSection from '@/components/HeroSection'
import Image from 'next/image'

// Three screens from the app on an iPhone (the App Store page's own pictures, without their frame), with that page's captions.
const APP_SCREENS = [
  { src: '/images/app/skater-home.webp', caption: 'Send a clip to your coach.', alt: "The app's home screen for a skater: Film your first clip" },
  { src: '/images/app/coach-markup.webp', caption: 'Draw on it. Slow it down. Talk over it.', alt: 'A coach drawing a circle and arrows on a skater\'s clip in the app' },
  { src: '/images/app/tricks.webp', caption: 'Track every trick you land', alt: "The app's trick list: 137 tricks, landed and working on" },
]

export default function HomePage() {
  return (
    <div>
      {/* Premium Hero Section */}
      <HeroSection />

      {/* WHO THIS IS FOR. 2026-12-15: the second sentence of the paragraph is new (honest about who gives feedback), a draft for Willy to check. */}
      <section className="section-spacing-lg border-b border-white/10">
        <div className="section-container">
          <p className="text-white/60 uppercase tracking-widest text-sm mb-8">For everyone who loves skating</p>

          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-display font-heading text-white mb-8">
                Coaching that <span className="text-brand-primary">actually helps</span>
              </h2>
              <p className="text-body text-white/70 max-w-xl">
                Whether you're just starting out or looking to nail that next trick, the app is built to help. Your coach breaks down your clips and gives you feedback, and you track your own progress. I genuinely love helping people get better at this amazing sport.
              </p>
            </div>
            <div className="relative h-[500px] rounded-2xl overflow-hidden border border-white/10 group">
              <Image
                src="/images/action/IMG_0438.jpeg"
                alt="Willy coaching a skater at a rail"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* INSIDE THE APP - real screens from the app on an iPhone; captions are the App Store page's own */}
      <section className="section-spacing-lg border-b border-white/10">
        <div className="section-container">
          <p className="text-white/60 uppercase tracking-widest text-sm mb-8">Inside the app</p>
          <h2 className="text-h2 font-heading text-white mb-12 md:mb-20">
            Real screens, <span className="text-brand-primary">from the app</span>
          </h2>

          <div className="grid grid-cols-3 gap-3 md:gap-12 max-w-4xl mx-auto">
            {APP_SCREENS.map((shot) => (
              <figure key={shot.src}>
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={600}
                  height={1216}
                  sizes="(min-width: 768px) 280px, 33vw"
                  className="w-full h-auto"
                />
                <figcaption className="text-white/70 text-sm md:text-body-sm mt-3 md:mt-5">{shot.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT YOU GET - Clean 3-Column Grid */}
      <section className="section-spacing-lg border-b border-white/10">
        <div className="section-container">
          <h2 className="text-h2 font-heading text-white mb-20 text-center">
            What you'll <span className="text-brand-primary">get</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Video Analysis */}
            <div className="border-l-2 border-brand-primary pl-8">
              <h3 className="text-h4 font-heading text-white mb-4">Feedback from Your Coach</h3>
              <p className="text-body-sm text-white/60">
                Send your clips to your coach and get feedback on your technique, right on the clip. Real coaching, not just social media likes.
              </p>
              <p className="text-body-sm text-white/40 mt-3" data-testid="capacity-line">{CAPACITY_LINE}</p>
            </div>

            {/* Track Progress */}
            <div className="border-l-2 border-brand-primary pl-8">
              <h3 className="text-h4 font-heading text-white mb-4">Track Your Growth</h3>
              <p className="text-body-sm text-white/60">
                Keep track of your progress. 137 tricks to work on, and you'll be amazed how much you improve over time.
              </p>
            </div>

            {/* Battle Friends */}
            <div className="border-l-2 border-brand-primary pl-8">
              <p className="text-brand-primary uppercase tracking-widest text-sm mb-2">Coming soon</p>
              <h3 className="text-h4 font-heading text-white mb-4">Have Fun with Friends</h3>
              <p className="text-body-sm text-white/60">
                Games of SKATE with your friends are on the way. Today you can already share a clip with your crew and cheer each other on.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHO IS WILLY - Full Screen Impact */}
      <section className="section-spacing-lg border-b border-white/10">
        <div className="section-container">
          <p className="text-white/60 uppercase tracking-widest text-sm mb-8">A little about me</p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="max-w-4xl">
              <h2 className="text-display-lg font-heading text-white mb-12">
                Pro skater, coach, <span className="text-brand-primary">helping skaters grow</span>
              </h2>
              <p className="text-body-lg text-white/70 max-w-2xl mb-8">
                I'm Willy Santos, and I've been incredibly fortunate to work with some amazing skaters. But honestly, what I love most is helping everyday skaters discover the joy of progression.
              </p>
              <Link href="/about" className="text-white underline decoration-brand-primary underline-offset-2 hover:decoration-brand-red-light text-lg font-heading tracking-wide">
                Get to know me better →
              </Link>
            </div>

            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 shadow-2xl group bg-white/5">
              <Image
                src="/images/Transworld-Skateboarding-Trick-Tips-with-Willy-Santos-VHS.webp"
                alt="Willy Santos VHS Trick Tips"
                fill
                className="object-contain p-4 group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </section>

      {/* BIG CTA - Centered */}
      <section className="section-spacing-lg border-b border-white/10">
        <div className="section-container text-center">
          <p className="text-white/60 uppercase tracking-widest text-sm mb-8">Ready to start?</p>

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
