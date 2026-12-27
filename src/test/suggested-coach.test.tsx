import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import PrivacyPage from '@/app/privacy/page'

// Word for word what Joe said yes to on 2026-12-26 (17:01Z); the app's own privacy text says the same.
describe('A coach we suggest, in the privacy policy', () => {
  it('stands under its own heading', () => {
    render(<PrivacyPage />)
    const heading = screen.getByRole('heading', { name: 'A coach we suggest' })
    expect(heading.nextElementSibling?.textContent).toBe(
      "The app's owners can suggest a coach to a skater who has none, at any age. You say yes or no. Nothing starts until you say yes.",
    )
  }, 60_000)
})
