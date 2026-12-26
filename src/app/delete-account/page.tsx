import Link from 'next/link'
import { Metadata } from 'next'

// The account deletion page Google Play's Data safety form links to (an in-app path plus a web page:
// the app or developer name, the steps, what is deleted, what is kept and for how long). Written from
// what the app does: Settings → Delete account (the app's delete-account-sheet.tsx and the
// delete-account edge function) and the Data Retention section of /privacy, which this page must agree with.
// Backups: the database is on Supabase's Pro plan, whose daily backups are kept 7 days.

export const metadata: Metadata = {
  title: 'Delete Your Account | The Skate Workshop',
  description: 'How to delete your The Skate Workshop account and what is deleted.',
}

const link = 'text-white underline decoration-brand-primary underline-offset-2 hover:decoration-brand-red-light'

export default function DeleteAccountPage() {
  return (
    <div className="pt-20">
      <section className="py-20 bg-gradient-to-b from-background-grouped to-background">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <h1 className="heading-xl mb-6">Delete your account</h1>
            <p className="text-xl text-ink-muted">
              The Skate Workshop app, by Joe&apos;s Tech Solutions LLC. You can delete your account and its data at any time.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="section-container">
          <div className="max-w-4xl mx-auto prose prose-invert prose-lg">
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-white mb-4">In the app</h2>
                <ol className="list-decimal pl-6 space-y-2 text-ink-muted leading-relaxed">
                  <li>Open The Skate Workshop and sign in.</li>
                  <li>Open Settings: a skater taps You, then Settings; a coach taps their picture at the top of Home.</li>
                  <li>Tap Delete account, then Yes, delete it.</li>
                  <li>Type DELETE and tap Delete my account.</li>
                </ol>
                <p className="text-ink-muted leading-relaxed mt-4">
                  A skater&apos;s account is nearly always deleted right away. When that can&apos;t be done automatically, and always for a coach, we delete it by hand within 30 days and email when it is done. A coach&apos;s account holds other people&apos;s conversations and clips, so a coach taps Ask to delete my account in the same place and we delete it by hand within 30 days, then email to say it is done.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-white mb-4">Without the app</h2>
                <p className="text-ink-muted leading-relaxed">
                  Email <a href="mailto:privacy@theskateworkshop.app?subject=Delete%20my%20account" className={link}>privacy@theskateworkshop.app</a> from the address you sign in with and ask us to delete your account. We delete it within 30 days and reply when it is done.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-white mb-4">What is deleted</h2>
                <p className="text-ink-muted leading-relaxed">
                  Your videos and voice notes, your conversations and messages, your progress (tricks, drills, playbook), your profile (name and birth year) and your sign-in (your email address).
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-white mb-4">What is kept, and for how long</h2>
                <ul className="list-disc pl-6 space-y-2 text-ink-muted leading-relaxed">
                  <li>Database backups, until they age out: they are kept for 7 days.</li>
                  <li>Crash reports, which hold no videos or messages, until the crash service removes them (at most 90 days).</li>
                  <li>A bug report that was already turned into a ticket.</li>
                  <li>A clip your coach turned into one of their drills stays as the coach&apos;s drill.</li>
                  <li>The record of a safety report, until that report&apos;s own end date.</li>
                  <li>A private copy of a video, a photo or a voice message that somebody reported, until the report is reviewed and for 30 days at most. Only the people who review reports can open it.</li>
                  <li>Anything the law requires us to keep.</li>
                </ul>
                <p className="text-ink-muted leading-relaxed mt-4">
                  More in our <Link href="/privacy" className={link}>Privacy Policy</Link>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
