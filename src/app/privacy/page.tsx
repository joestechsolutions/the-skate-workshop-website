import Link from 'next/link'
import { Metadata } from 'next'

// Written from what the app and this website actually do. The language shared
// with the app (what we collect, the weekly email to a parent, children) is kept in
// step with the app's src/legal-documents/index.ts; the website's own collection (forms, analytics) is verified
// against its own src/app/api/* routes and src/app/layout.tsx.

export const metadata: Metadata = {
  title: 'Privacy Policy | The Skate Workshop',
  description: 'Privacy Policy for The Skate Workshop app and website.',
}

export default function PrivacyPage() {
  return (
    <div className="pt-20">
      <section className="py-20 bg-gradient-to-b from-background-grouped to-background">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <h1 className="heading-xl mb-6">Privacy Policy</h1>
            <p className="text-xl text-ink-muted">
              Last Updated: December 25, 2026
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="section-container">
          <div className="max-w-4xl mx-auto prose prose-invert prose-lg">
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-white mb-4">Introduction</h2>
                <p className="text-ink-muted leading-relaxed">
                  The Skate Workshop app and this website are built and operated by Joe's Tech Solutions LLC ("we," "our," or "us"). This Privacy Policy explains what both collect, why, and how you can have it deleted. It's written from what the code actually does — if you find it describing something that isn't real, tell us and we'll fix it.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-white mb-4">Information the App Collects</h2>

                <h3 className="text-2xl font-bold text-white mb-3 mt-6">Account information</h3>
                <p className="text-ink-muted leading-relaxed mb-4">
                  Creating an account requires an email address, handled by our authentication provider (Supabase Auth) via a one-time sign-in code — no password. You choose a display name and a role — athlete or coach. Coaches are identified by a coach code; athletes optionally enter one to link to a specific coach.
                </p>

                <h3 className="text-2xl font-bold text-white mb-3 mt-6">Training content and messages</h3>
                <p className="text-ink-muted leading-relaxed">
                  Videos, photos, and text or voice messages you send to your matched coach or athlete are stored to deliver that feature. Messages are visible only to you and the coach or athlete you're paired with — never to your crew, other athletes, or other coaches. Our own staff can access data, including messages, only where needed to investigate a report, keep someone safe, fix a technical problem, or comply with the law.
                </p>

                <h3 className="text-2xl font-bold text-white mb-3 mt-6">Sharing a clip or milestone with your crew</h3>
                <p className="text-ink-muted leading-relaxed">
                  Your training clips and progress milestones are private by default. You can choose to share an individual clip or milestone with your "crew" — the other athletes who train with your coach. This sharing is opt-in per item; nothing is shared automatically. You can make a shared clip private again at any time, and your coach can take a shared clip down. Sharing a clip does not share your messages, and coaches other than your own still cannot see your content.
                </p>

                <h3 className="text-2xl font-bold text-white mb-3 mt-6">Photos</h3>
                <p className="text-ink-muted leading-relaxed">
                  You can set a profile photo, and the in-app feedback tool can attach a screenshot from your photo library if you choose to include one when reporting a problem.
                </p>

                <h3 className="text-2xl font-bold text-white mb-3 mt-6">Your profile</h3>
                <p className="text-ink-muted leading-relaxed">
                  A skater can answer three questions in Your profile: stance, what they skate, and the year they started. Each is picked from a list, and each is optional. A skater&apos;s coach sees the answers. While a skater asks to join a crew, the coach they asked and the app&apos;s owners see them too. They also see “Under 18” beside the skater&apos;s name if the skater is 18 or younger this year or gave no birth year, and “18 or over” if not, whether or not the skater answered anything. Crew-mates see an answer only if the skater chooses to show it to the crew. A coach can write a profile in Settings: a few lines about them, highlights, the year they started coaching, what they coach and at which levels, the languages they speak, and links to their own pages. A skater who is choosing a coach sees it once that coach is shown in the list, and the app&apos;s owners see it too. The app also keeps which of its languages you use it in, and shows that language on your profile. A skater&apos;s coach sees it. Crew-mates see it too, unless the skater is 18 or younger this year or gave no birth year. A coach&apos;s skaters see the coach&apos;s. Your profile is deleted with your account.
                </p>

                <h3 className="text-2xl font-bold text-white mb-3 mt-6">A coach we suggest</h3>
                <p className="text-ink-muted leading-relaxed">
                  The app&apos;s owners can suggest a coach to a skater who has none, at any age. You say yes or no. Nothing starts until you say yes.
                </p>

                <h3 className="text-2xl font-bold text-white mb-3 mt-6">Weekly email to a parent</h3>
                <p className="text-ink-muted leading-relaxed">
                  This is optional and off unless a skater turns it on by adding a parent or guardian&apos;s email in Settings. That address then gets one email a week, on Sunday evening (Los Angeles time), and only in weeks when something happened in the skater&apos;s coaching. It gives the skater&apos;s first name and the coach&apos;s name, and lists: the clips the skater sent, the clips the coach added and the clips the skater shared with their crew (each by its trick and day, never the video); the coach&apos;s typed notes in full; a line for each voice note (its length, never the recording) and each markup the coach made; sessions booked; tricks landed; whether the contest playbook was updated; and how many messages the skater sent, never their words. It has no videos, no photos and no links into the app. To stop it, the parent taps &ldquo;stop these emails&rdquo; at the bottom of any of these emails and confirms, or uses their mail app&apos;s unsubscribe button; the skater can also remove the address in Settings at any time. The email is sent through Resend.
                </p>

                <h3 className="text-2xl font-bold text-white mb-3 mt-6">Emails from the app</h3>
                <p className="text-ink-muted leading-relaxed">
                  The weekly email to a parent is not the only email the app sends through Resend. These go through Resend too, and Resend receives the address each one goes to and the email. When someone signs up, the app&apos;s owners get a notice with the name they typed (a skater&apos;s first name only), whether they are a skater or a coach, the time, and their email address with most of it hidden (like j***@g***.com). When someone asks to coach, the owners get the name they typed, the time and the same hidden address. When a skater asks to join a coach&apos;s crew, the coach gets the skater&apos;s first name (or, if several asked, only how many). When the coach says yes, the skater gets a &quot;you&apos;re in&quot; email with the coach&apos;s name. If more than 20 people sign up in one hour, the owners get the rest as one number, with no names.
                </p>

                <h3 className="text-2xl font-bold text-white mb-3 mt-6">Our logo in emails</h3>
                <p className="text-ink-muted leading-relaxed">
                  Some emails to coaches and to the app&apos;s owners show our logo. Your mail app loads it from our website when you open the email, so, like any web page, our website&apos;s host sees your mail app&apos;s internet address and when it loaded. Emails to skaters and to parents load nothing.
                </p>

                <h3 className="text-2xl font-bold text-white mb-3 mt-6">Push notifications</h3>
                <p className="text-ink-muted leading-relaxed">
                  If you allow notifications, we store a device push token so we can send them. It identifies your device for this purpose only.
                </p>

                <h3 className="text-2xl font-bold text-white mb-3 mt-6">Crash reports, diagnostics, and bug reports</h3>
                <p className="text-ink-muted leading-relaxed">
                  The app uses Sentry to capture crash reports and errors, and runs light performance diagnostics (page-load and navigation timing) on a sample of sessions, so we can find and fix problems — this does not include session recordings or screenshots of your screen. The in-app feedback tool sends your device name and model, OS version, app version, and the screen you were on, plus whatever you write and an optional screenshot, to a private GitHub issue — Slack gets only a link and a report ID, not your device details or what you wrote.
                </p>

                <h3 className="text-2xl font-bold text-white mb-3 mt-6">Maps and place search</h3>
                <p className="text-ink-muted leading-relaxed">
                  The park map is drawn by Google Maps on app builds that carry it, and by OpenFreeMap (from OpenStreetMap data) on older ones: when you open the map, your phone asks that service for the area on screen. When you search the map, the words you type and the rough area the map is showing go to Photon, a place search run by komoot. Each of them sees your phone&apos;s internet address, as any website does. None receives your name, your email or anything from your account. What Google does with what it receives is covered by the <a href="https://policies.google.com/privacy" className="text-white underline decoration-brand-primary underline-offset-2 hover:decoration-brand-red-light">Google Privacy Policy</a>, and using the map means accepting the <a href="https://maps.google.com/help/terms_maps.html" className="text-white underline decoration-brand-primary underline-offset-2 hover:decoration-brand-red-light">Google Maps/Google Earth Additional Terms of Service</a>. The app does not read where your phone is, so it sends no location of yours to any of them.
                </p>

                <h3 className="text-2xl font-bold text-white mb-3 mt-6">Time zone</h3>
                <p className="text-ink-muted leading-relaxed">
                  The app shows your coach your time zone, so they know your local time.
                </p>

                <h3 className="text-2xl font-bold text-white mb-3 mt-6">Your age range from the app store</h3>
                <p className="text-ink-muted leading-relaxed">
                  Some laws (in Texas, and in California from January 2027) make the App Store and Google Play tell an app a person&apos;s age range: under 13, 13 to 15, 16 to 17, or 18 and over. Where such a law covers you, the app asks the store for it when you first open the app on a phone and when you sign up. It is used only to keep the app to people 13 and older, to give people under 18 the settings made for them, and to wait for a parent&apos;s yes where the law asks for one. We do not store the range, send it to our servers or share it: the app uses it on your phone and drops it. The phone keeps only the time it was asked and whether the answer stopped the app, never an age or a reason. If the store says you are under 18 and the birthday you typed says 18 or over, your account is made without a birth year and gets the settings for people under 18. If such a law covers you and the store has not answered when you sign up, a birthday of 18 or over waits on your phone and the account has no birth year until the store answers, for a week at most. If the store says that someone under 13 is using the app, the app stops and signs them out on that phone.
                </p>

                <h3 className="text-2xl font-bold text-white mb-3 mt-6">What we do not collect in the app</h3>
                <p className="text-ink-muted leading-relaxed">
                  We do not process payments or collect payment information anywhere in the app — there is no billing system built into it. We do not run advertising and do not sell or share your information with advertisers.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-white mb-4">Information This Website Collects</h2>
                <p className="text-ink-muted leading-relaxed mb-4">
                  Separately from the app, this website collects information if you use one of its forms:
                </p>
                <ul className="list-disc list-inside space-y-2 text-ink-muted ml-4">
                  <li><strong className="text-white">Coach application:</strong> name, email, phone number, years of experience, and whatever you write</li>
                  <li><strong className="text-white">Contact form:</strong> name, email, the type of inquiry, and your message</li>
                  <li><strong className="text-white">Waitlist:</strong> name and email</li>
                </ul>
                <p className="text-ink-muted leading-relaxed mt-4">
                  These are sent by email through our provider (Hostinger), and a submission may also be logged on our server. This website also runs Vercel Analytics, which counts page views without cookies and without building a profile of you.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-white mb-4">Who We Share Information With</h2>
                <p className="text-ink-muted leading-relaxed mb-4">
                  We use these providers to run the app and this website, and they process data on our behalf, not for their own purposes:
                </p>
                <ul className="list-disc list-inside space-y-2 text-ink-muted ml-4">
                  <li>Supabase — database, file storage, and authentication</li>
                  <li>Sentry — crash reports and performance diagnostics</li>
                  <li>Expo / EAS — app builds, over-the-air updates, and delivering push notifications through Apple and Google's own push services</li>
                  <li>Resend — sends the optional weekly email to a parent or guardian and the app&apos;s other emails (see Emails from the app above), so it receives the address each one goes to and the email</li>
                  <li>GitHub and Slack — in-app bug reports become a private GitHub issue and a Slack notification, visible to us only</li>
                  <li>Vercel — hosting and analytics for this website</li>
                  <li>Hostinger — sends the email for this website's forms</li>
                  <li>Google Cloud Translation — translates a message when its reader asks (see Translation below)</li>
                </ul>
                <h3 className="text-2xl font-bold text-white mb-3 mt-6">Translation</h3>
                <p className="text-ink-muted leading-relaxed mb-4">
                  When you tap See translation, or turn on Translate this chat, the words of those messages are sent to Google Cloud Translation and come back in your app&apos;s language. Google uses them only to translate them and does not keep them or learn from them. We keep the translation with the message, so it is not sent again, and delete it when the message is deleted. Nothing is sent unless the reader asks. When someone turns on translation in a chat, everyone in it is told.
                </p>
                <h3 className="text-2xl font-bold text-white mb-3 mt-6">Legal requirements</h3>
                <p className="text-ink-muted leading-relaxed">
                  We may disclose information if required by law or a valid request from a public authority.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-white mb-4">Data Security</h2>
                <p className="text-ink-muted leading-relaxed">
                  App data is stored in Supabase with row-level security scoping each user's access to their own account, their coach–athlete pairing, and (for a shared clip or milestone) the crew they've chosen to share with. No method of transmission or storage is 100% secure, and we can't guarantee absolute security.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-white mb-4">Your Privacy Rights</h2>
                <p className="text-ink-muted leading-relaxed mb-4">
                  You can delete your account in the app: open Settings, then Delete account. A skater&apos;s account is nearly always deleted right away. When that can&apos;t be done automatically, and always for a coach, we delete it by hand within 30 days and email when it is done. A coach&apos;s account holds other people&apos;s conversations and clips, so a coach asks in the app and we delete it by hand within 30 days and email when it is done.
                </p>
                <p className="text-ink-muted leading-relaxed mb-4">
                  You can also email <a href="mailto:privacy@theskateworkshop.app" className="text-white underline decoration-brand-primary underline-offset-2 hover:decoration-brand-red-light">privacy@theskateworkshop.app</a> to ask what we hold about you, request a copy, ask for a correction, or ask for deletion. If you&apos;re in California, the UK, or the EU, these are rights you have in law; we&apos;ll do it either way.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-white mb-4">Children's Privacy</h2>
                <p className="text-ink-muted leading-relaxed">
                  The Skate Workshop is for people 13 and older. Sign-up asks for a birthday; if it shows someone under 13, no account is made and the app deletes the sign-in that was just started. If that deletion cannot finish (for example, with no signal), that sign-in stays until we remove it. We collect the minimum: name, email, birth year, the clips sent to the coach, the profile answers they choose to give, the language they use the app in, and which days they open the app. We rely on what is entered: we do not check anyone&apos;s age or identity against documents. If you&apos;re a parent or guardian and believe a child under 13 has an account, email <a href="mailto:privacy@theskateworkshop.app" className="text-white underline decoration-brand-primary underline-offset-2 hover:decoration-brand-red-light">privacy@theskateworkshop.app</a> and we will delete it. See also our <Link href="/terms" className="text-white underline decoration-brand-primary underline-offset-2 hover:decoration-brand-red-light">Terms of Service</Link> for how this affects who's agreeing to what.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-white mb-4">Data Retention</h2>
                <p className="text-ink-muted leading-relaxed">
                  We keep your account data in our active systems while your account is active. When an account is deleted, its content and personal information are removed from those systems. What cannot be removed at once: database backups, until they age out; a bug report that was already turned into a ticket; crash reports. Two things stay on purpose: a clip your coach turned into one of their drills stays as the coach&apos;s drill, and the record of a safety report stays until that report&apos;s own end date. If somebody reports a video, a photo or a voice message, we may also keep a private copy of it until the report is reviewed, for 30 days at most, even if it or the account is deleted in the meantime. Only the people who review reports can open that copy. We also keep anything the law requires us to keep.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-white mb-4">Changes to This Privacy Policy</h2>
                <p className="text-ink-muted leading-relaxed">
                  If what we collect changes, this page changes with it, and the "Last Updated" date changes too.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-white mb-4">Contact Us</h2>
                <div className="bg-surface border border-line rounded-xl p-6">
                  <p className="text-white mb-2">The Skate Workshop</p>
                  <p className="text-ink-muted">Operated by: Joe's Tech Solutions LLC</p>
                  <p className="text-ink-muted mt-2">Privacy: <a href="mailto:privacy@theskateworkshop.app" className="text-white underline decoration-brand-primary underline-offset-2 hover:decoration-brand-red-light">privacy@theskateworkshop.app</a></p>
                  <p className="text-ink-muted">Support: <a href="mailto:support@theskateworkshop.app" className="text-white underline decoration-brand-primary underline-offset-2 hover:decoration-brand-red-light">support@theskateworkshop.app</a></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
