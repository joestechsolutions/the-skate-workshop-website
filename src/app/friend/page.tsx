import type { Metadata } from 'next'
import { headers } from 'next/headers'
import StoreButtons from '@/components/StoreButtons'
import { friendDeepLink } from '@/lib/friend-link'

// Where a friend's link lands: one button opens the app, and the two stores are there for who has no app yet. It does not
// open the app by itself: on a phone without the app Safari would answer with an error page.
const title = 'Play a game of SKATE | The Skate Workshop'
const description = 'A friend wants to play a game of SKATE with you in The Skate Workshop app.'

export const metadata: Metadata = {
  title,
  description,
  robots: { index: false, follow: false },
  referrer: 'no-referrer',
  // What a chat shows under the link: that it is a game, and never who sent it.
  openGraph: { title, description, siteName: 'The Skate Workshop App', images: ['/og-image.png'], type: 'website' },
  twitter: { card: 'summary_large_image', title, description, images: ['/og-image.png'] },
}

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> }

export default async function FriendPage({ searchParams }: Props) {
  const open = friendDeepLink((await searchParams).k, (await headers()).get('user-agent'))

  return (
    <div className="pt-20 min-h-screen flex items-center">
      <div className="section-container w-full">
        <div className="max-w-3xl mx-auto py-16 text-center">
          <p className="text-white/60 uppercase tracking-widest text-sm mb-4">A friend wants to play you</p>
          <h1 className="text-display-xl font-heading text-white mb-6">PLAY A GAME OF SKATE</h1>
          <p className="text-body text-white/70 max-w-xl mx-auto">
            One of you films a trick, the other has to match it. Miss it and you take a letter. You can be in two different cities.
          </p>

          {open ? (
            <div className="mt-10">
              <a
                href={open}
                className="inline-flex min-h-[56px] w-full items-center justify-center rounded-full bg-brand-primary px-8 text-lg font-bold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
              >
                Open in the app
              </a>
              <p className="text-body-sm text-white/60 mt-4 max-w-md mx-auto">
                Nothing happens? Get the app first, on your phone. If you have it, open this page in Safari or Chrome.
              </p>
            </div>
          ) : (
            <p className="text-body text-white mt-10">This link is not complete. Ask your friend to send it again.</p>
          )}

          <section aria-labelledby="get-the-app" className="mt-14">
            <h2 id="get-the-app" className="text-white/60 uppercase tracking-widest text-sm mb-4">
              No app yet?
            </h2>
            <StoreButtons center />
            {open && (
              <p className="text-body-sm text-white/60 mt-6 max-w-md mx-auto">
                Get it and sign up. Then come back to this page and tap Open in the app.
              </p>
            )}
          </section>

          <p className="text-body-sm text-white/60 mt-10 max-w-md mx-auto">
            Friends by link are for 18 and over. A link works once, for one person, for a week.
          </p>
        </div>
      </div>
    </div>
  )
}
