import type { Metadata } from 'next'
import { headers } from 'next/headers'
import OpenInApp from '@/components/OpenInApp'
import StoreButtons from '@/components/StoreButtons'
import { appleLink, friendCode, friendDeepLink, saysMac } from '@/lib/friend-link'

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
  const code = friendCode((await searchParams).k)
  const userAgent = (await headers()).get('user-agent')

  return (
    <div className="pt-20 min-h-screen flex items-center">
      <div className="section-container w-full">
        <div className="max-w-3xl mx-auto py-16 text-center">
          <p className="text-white/60 uppercase tracking-widest text-sm mb-4">A friend wants to play you</p>
          <h1 className="text-display-xl font-heading text-white mb-6">PLAY A GAME OF SKATE</h1>
          <p className="text-body text-white/70 max-w-xl mx-auto">
            One of you films a trick, the other has to match it. Miss it and you take a letter. You can be in two different cities.
          </p>

          {code ? (
            <OpenInApp href={friendDeepLink(code, userAgent)} ifTouched={saysMac(userAgent) ? appleLink(code) : null} />
          ) : (
            <p className="text-body text-white mt-10">This link is not complete. Ask your friend to send it again.</p>
          )}

          <section aria-labelledby="get-the-app" className="mt-14">
            <h2 id="get-the-app" className="text-white/60 uppercase tracking-widest text-sm mb-4">
              No app yet?
            </h2>
            <StoreButtons center />
            {code && (
              <p className="text-body-sm text-white/60 mt-6 max-w-md mx-auto">
                Get it and sign up. Then open this link again on your phone.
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
