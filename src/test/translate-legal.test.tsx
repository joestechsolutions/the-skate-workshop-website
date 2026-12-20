import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import PrivacyPage from '../app/privacy/page'
import TermsPage from '../app/terms/page'

// The Translate plan (app, Dec 15 2026), page 31: the privacy paragraph word for word, and the notice Google requires
// for its Cloud Translation, in full. The app's in-app Privacy and Terms carry the same two texts.
describe('Translation in the legal pages', () => {
  it('Privacy: the paragraph on Google Cloud Translation, and Google among the providers', () => {
    render(<PrivacyPage />)
    expect(
      screen.getByText(
        "When you tap See translation, or turn on Translate this chat, the words of those messages are sent to Google Cloud Translation and come back in your app's language. Google uses them only to translate them and does not keep them or learn from them. We keep the translation with the message, so it is not sent again, and delete it when the message is deleted. Nothing is sent unless the reader asks. When someone turns on translation in a chat, everyone in it is told."
      )
    ).toBeTruthy()
    expect(screen.getByText(/Google Cloud Translation — translates a message when its reader asks/)).toBeTruthy()
  })

  it('Terms: Google’s translation notice, in full', () => {
    render(<TermsPage />)
    expect(screen.getByText(/^THIS SERVICE MAY CONTAIN TRANSLATIONS POWERED BY GOOGLE\. GOOGLE DISCLAIMS ALL WARRANTIES RELATED TO THE TRANSLATIONS, EXPRESS OR IMPLIED, INCLUDING ANY WARRANTIES OF ACCURACY, RELIABILITY, AND ANY IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT\.$/)).toBeTruthy()
  })
})
