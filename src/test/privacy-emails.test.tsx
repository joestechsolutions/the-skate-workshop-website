import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import PrivacyPage from '../app/privacy/page'

// Dec 16 2026: the two paragraphs word for word; the app's in-app Privacy (src/legal-documents/master.json) carries the same
// two texts under the same headings. The logo loads only in emails to coaches and owners; the app's own emails go
// through Resend, as the parents' weekly email does.
describe('Emails in the privacy policy', () => {
  it('Emails from the app and Our logo in emails, word for word, and Resend among the providers', () => {
    render(<PrivacyPage />)
    expect(screen.getByRole('heading', { name: "Emails from the app" })).toBeTruthy()
    expect(
      screen.getByText(
        "The weekly email to a parent is not the only email the app sends through Resend. These go through Resend too, and Resend receives the address each one goes to and the email. When someone signs up, the app's owners get a notice with the name they typed (a skater's first name only), whether they are a skater or a coach, the time, and their email address with most of it hidden (like j***@g***.com). When someone asks to coach, the owners get the name they typed, the time and the same hidden address. When a skater asks to join a coach's crew, the coach gets the skater's first name (or, if several asked, only how many). When the coach says yes, the skater gets a \"you're in\" email with the coach's name. If more than 20 people sign up in one hour, the owners get the rest as one number, with no names."
      )
    ).toBeTruthy()
    expect(screen.getByRole('heading', { name: "Our logo in emails" })).toBeTruthy()
    expect(
      screen.getByText(
        "Some emails to coaches and to the app's owners show our logo. Your mail app loads it from our website when you open the email, so, like any web page, our website's host sees your mail app's internet address and when it loaded. Emails to skaters and to parents load nothing."
      )
    ).toBeTruthy()
    expect(screen.getByText(/Resend — sends the optional weekly email to a parent or guardian and the app's other emails/)).toBeTruthy()
    expect(screen.getByText(/keep a private copy of it until the report is reviewed, for 30 days at most/)).toBeTruthy()
    expect(screen.getByText('Last Updated: January 2, 2027')).toBeTruthy()
  })
})
