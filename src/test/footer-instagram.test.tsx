import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Footer from '@/components/Footer'

describe('the footer Instagram link', () => {
  it("opens the app's own account in a new tab and has a name for screen readers", () => {
    render(<Footer />)
    const link = screen.getByRole('link', { name: 'The Skate Workshop on Instagram' })
    expect(link).toHaveAttribute('href', 'https://www.instagram.com/theskateworkshop.app/')
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  })
})
