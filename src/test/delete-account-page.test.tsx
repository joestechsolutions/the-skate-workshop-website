import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import DeleteAccountPage from '../app/delete-account/page'

// Google Play's Data safety form links here: the page must name the app and developer, give the steps,
// and say what is deleted and what is kept for how long (and agree with /privacy's Data Retention).
describe('Delete your account page', () => {
  it('names the app and the developer', () => {
    render(<DeleteAccountPage />)
    expect(screen.getByText(/The Skate Workshop app, by Joe's Tech Solutions LLC/)).toBeTruthy()
  })

  it('gives the in-app steps with the app\'s own button words, and a way without the app', () => {
    render(<DeleteAccountPage />)
    expect(screen.getByText(/Tap Delete account, then Yes, delete it/)).toBeTruthy()
    expect(screen.getByText(/Type DELETE and tap Delete my account/)).toBeTruthy()
    const mail = screen.getByRole('link', { name: 'privacy@theskateworkshop.app' })
    expect(mail.getAttribute('href')).toMatch(/^mailto:privacy@theskateworkshop\.app/)
  })

  it('says what is deleted and how long what is kept stays', () => {
    render(<DeleteAccountPage />)
    expect(screen.getByText(/videos and voice notes/)).toBeTruthy()
    expect(screen.getByText(/they are kept for 7 days/)).toBeTruthy()
    expect(screen.getByText(/at most 90 days/)).toBeTruthy()
    expect(screen.getByText(/that somebody reported, until the report is reviewed and for 30 days at most/)).toBeTruthy()
  })
})
