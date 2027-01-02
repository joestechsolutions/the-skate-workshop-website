import { Metadata } from 'next'
import LegalText, { type LegalPart } from '@/components/LegalText'
import master from '@/legal/master.json'

// The text is src/legal/master.json, the same file the app carries word for word
// (its test holds the same SHA-256). Change the words there, never in this page.

export const metadata: Metadata = {
  title: 'Terms of Service | The Skate Workshop',
  description: 'Terms of Service for The Skate Workshop app and website.',
}

export default function TermsPage() {
  return (
    <div className="pt-20">
      <section className="py-20 bg-gradient-to-b from-background-grouped to-background">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <h1 className="heading-xl mb-6">Terms of Service</h1>
            <p className="text-xl text-ink-muted">
              Last Updated: {master.updated}
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="section-container">
          <div className="max-w-4xl mx-auto prose prose-invert prose-lg">
            <LegalText parts={master.terms as LegalPart[]} />
          </div>
        </div>
      </section>
    </div>
  )
}
