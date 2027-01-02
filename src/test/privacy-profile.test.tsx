import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import PrivacyPage from '../app/privacy/page'

// Dec 18 2026: profiles reach the stores with the app's 3.0.5 notes. The paragraph is word for word the app's own
// in-app Privacy entry "Your profile" (src/legal-documents/master.json there), and Children counts the answers among
// what a young skater gives. Each sentence was checked against the app's server files 0067, 0078, 0085 and 0086.
describe('Profiles in the privacy policy', () => {
  it('Your profile, word for word, under its own heading', () => {
    render(<PrivacyPage />)
    expect(screen.getByRole('heading', { name: 'Your profile' })).toBeTruthy()
    expect(
      screen.getByText(
        "A skater can answer three questions in Your profile: stance, what they skate, and the year they started. Each is picked from a list, and each is optional. A skater's coach sees the answers. While a skater asks to join a crew, the coach they asked and the app's owners see them too. They also see “Under 18” beside the skater's name if the skater is 18 or younger this year or gave no birth year, and “18 or over” if not, whether or not the skater answered anything. Crew-mates see an answer only if the skater chooses to show it to the crew. A coach can write a profile in Settings: a few lines about them, highlights, the year they started coaching, what they coach and at which levels, the languages they speak, and links to their own pages. A skater who is choosing a coach sees it once that coach is shown in the list, and the app's owners see it too. The app also keeps which of its languages you use it in, and shows that language on your profile. A skater's coach sees it. Crew-mates see it too, unless the skater is 18 or younger this year or gave no birth year. A coach's skaters see the coach's. Your profile is deleted with your account."
      )
    ).toBeTruthy()
  })

  it('Children counts the profile answers, and the date moved', () => {
    render(<PrivacyPage />)
    expect(
      screen.getByText(/We collect the minimum: name, email, birth year, the videos and photos they send or keep for themselves, their messages and voice notes, a profile photo if they set one, their trick progress and sessions, the profile answers they choose to give, their time zone, a parent's email if they add one, the language they use the app in, and which days they open the app\./)
    ).toBeTruthy()
    expect(screen.getByText('Last Updated: January 2, 2027')).toBeTruthy()
  })
})
