import { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import TwemojiWrapper from '@/components/Twemoji'

export const metadata: Metadata = {
  title: 'About Willy Santos',
  description: 'Meet Willy Santos: pro skater, coach with Commission Skateboard France, and the man behind Willy\'s Workshop.',
}

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero Section - Minimal */}
      <section className="section-spacing-lg border-b border-white/10">
        <div className="section-container">
          <p className="text-white/60 uppercase tracking-widest text-sm mb-8">Meet Willy</p>

          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div>
              <h1 className="text-display-xl font-heading text-white mb-12">
                World Class <span className="text-brand-primary">Skate Mentor</span>
              </h1>
              <p className="text-body-lg text-white/80 mb-8 max-w-xl">
                Hey, I'm Willy Santos. I coach with Commission Skateboard France and athletes from around the world, including X-Games medalists. I love helping skaters at every level find their flow and push their limits.
              </p>
            </div>

            <div className="relative h-[600px] bg-surface/30 rounded-2xl overflow-hidden">
              <Image
                src="/images/coach-willy.jpg"
                alt="Willy Santos"
                fill
                className="object-cover object-top"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* WHO HE'S COACHED */}
      <section className="section-spacing-lg border-b border-white/10">
        <div className="section-container">
          <h2 className="text-h2 font-heading text-white mb-20 text-center">
            Some amazing people I've <span className="text-brand-primary">worked with</span>
          </h2>

          {/* Notable Athletes - Clean Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 max-w-6xl mx-auto">
            {[
              { name: "Lucie Schoonheere", flag: "🇫🇷🥇", img: "/images/athletes/lucie-schoonheere.jpg", ig: "lucie_schoonheere" },
              { name: "Vincent Milou", flag: "🇫🇷🏅", img: "/images/athletes/vincent-milou.jpg", ig: "vincentmilou" },
              { name: "Bryce Wettstein", flag: "🇺🇸🏅", img: "/images/athletes/bryce-wettstein.jpg", ig: "brycewettstein" },
              { name: "Sakura Yosozumi", flag: "🇯🇵🥇", img: "/images/athletes/sakura-yosozumi.jpg", ig: "sakura_yosozumi" },
              { name: "Joseph Garbaccio", flag: "🇫🇷🏆", img: "/images/athletes/joseph-garbaccio.jpg", ig: "joseph_garbaccio" },
              { name: "Mazel Paris", flag: "🇵🇭", img: "/images/athletes/mazel-paris.jpg", ig: "mazelparis" },
              { name: "Ichiro Tsuzuki", flag: "🇯🇵", img: "/images/athletes/ichiro-tsuzuki.jpg", ig: "t.ichiro04" },
              { name: "Nana Conda", flag: "🇫🇷🏅", img: "/images/athletes/nana-conda.jpg", ig: "nanacondaskate" },
              { name: "Noé Montagard", flag: "🇫🇷", img: "/images/athletes/noe-montagard.jpg", ig: "noe_montagard" },
              { name: "Tom Martin", flag: "🇫🇷", img: "/images/athletes/tom-martin.jpg", ig: "tom.martin.13" },
            ].map((athlete) => (
              <a
                key={athlete.name}
                href={`https://www.instagram.com/${athlete.ig}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="group"
              >
                <div className="relative aspect-square mb-3 rounded-xl overflow-hidden">
                  <Image
                    src={athlete.img}
                    alt={athlete.name}
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                  />
                </div>
                <div className="text-center">
                  <TwemojiWrapper className="text-lg mb-1 block">
                    {athlete.flag}
                  </TwemojiWrapper>
                  <p className="text-sm text-white/80 font-heading group-hover:text-white group-hover:underline decoration-brand-primary underline-offset-2 transition-colors">
                    {athlete.name.toUpperCase()}
                  </p>
                </div>
              </a>
            ))}
          </div>

          <p className="text-body-sm text-white/50 text-center mt-16 max-w-2xl mx-auto">
            I've been incredibly fortunate to work with X-Games medalists and the Commission Skateboard France team. Each one has taught me something new about dedication and passion for skating.
          </p>
        </div>
      </section>

      {/* WHAT HE BELIEVES. 2026-12-15: the step-by-step and Personal Support lines are new (honest about the 137 tricks being
          the app's, and his crew being small), drafts for Willy to check. */}
      <section className="section-spacing-lg border-b border-white/10">
        <div className="section-container">
          <p className="text-white/60 uppercase tracking-widest text-sm mb-8">How I like to help</p>

          <div className="max-w-4xl">
            <h2 className="text-display-lg font-heading text-white mb-12">
              Master the <span className="text-brand-primary">fundamentals</span><br/>
              Build <span className="text-brand-primary">real progress</span>
            </h2>

            <div className="grid md:grid-cols-3 gap-10">
              <div className="border-l-2 border-brand-primary pl-6">
                <h3 className="text-h4 font-heading text-white mb-3">Build Strong Foundations</h3>
                <p className="text-body-sm text-white/60">
                  I believe in getting the basics solid first. Once you have good fundamentals, everything else becomes so much easier and more fun.
                </p>
              </div>

              <div className="border-l-2 border-brand-primary pl-6">
                <h3 className="text-h4 font-heading text-white mb-3">Take It Step by Step</h3>
                <p className="text-body-sm text-white/60">
                  There's no rush! Work through tricks at your own pace. The app has 137 tricks to explore, one step at a time.
                </p>
              </div>

              <div className="border-l-2 border-brand-primary pl-6">
                <h3 className="text-h4 font-heading text-white mb-3">Personal Support</h3>
                <p className="text-body-sm text-white/60">
                  Everyone learns differently, so the skaters in my crew get feedback that fits their style and goals. My crew is small, so not everyone gets a spot.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WILLY'S WORKSHOP: his brands. DRAFT wording from his own public material (willysworkshop.com,
          YouTube @TheWillysworkshop, Frank151 interview 2026-03-09); Willy may correct it later. */}
      <section className="section-spacing-lg border-b border-white/10">
        <div className="section-container">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <p className="text-white/60 uppercase tracking-widest text-sm mb-8">When I&apos;m not coaching</p>
            <h2 className="text-display-lg font-heading text-white mb-8">
              I run the <span className="text-brand-primary">Workshop</span>
            </h2>
            <p className="text-body-lg text-white/80 max-w-2xl mx-auto">
              Willy&apos;s Workshop is my brand, from the streets of the Philippines to the skate spots of San Diego. A few other things grew out of it with my crew.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
            {[
              { name: "Willy's Workshop", text: "The main one: Workshop decks, artist series and team models, plus apparel and accessories.", href: "https://willysworkshop.com/" },
              { name: "Skate Warz", text: "Curb battles. We were skating curbs anyway, so we turned it into a game of SKATE. We're in season five now.", href: "https://www.instagram.com/skate_warz/" },
              { name: "Couch Curbs", text: "The best-selling pillow for skateboarders.", href: "https://www.instagram.com/couchcurbs/" },
              { name: "Kain Tayo Day", text: "A celebration of the Filipino spirit. There's a Skate Warz game of SKATE, and we collect Balikbayan boxes to help build skateparks for kids in the Philippines.", href: "https://www.instagram.com/kaintayoday/" },
              { name: "Team France", text: "I coach under the flag of Team France, with Commission Skateboard France.", href: "https://www.instagram.com/commission_skateboard_france/" },
            ].map((brand) => (
              <a
                key={brand.name}
                href={brand.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group border-l-2 border-brand-primary pl-6 block"
              >
                <h3 className="text-h4 font-heading text-white mb-3 group-hover:underline decoration-brand-primary underline-offset-2">{brand.name}</h3>
                <p className="text-body-sm text-white/60">{brand.text}</p>
              </a>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link
              href="https://willysworkshop.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-lg px-12 py-4 inline-block"
            >
              Check out the Workshop
            </Link>
          </div>
        </div>
      </section>

      {/* BIG CTA */}
      <section className="section-spacing-lg">
        <div className="section-container text-center">
          <p className="text-white/60 uppercase tracking-widest text-sm mb-8">Want to get started?</p>

          <h2 className="text-display font-heading text-white mb-12 max-w-5xl mx-auto">
            Ready to take your skating <span className="text-brand-primary">to the next level</span>?
          </h2>

          <Link href="/download" className="btn-primary text-lg px-16 py-6 inline-block">
            Get the app
          </Link>
        </div>
      </section>
    </div>
  )
}
