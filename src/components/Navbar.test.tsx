import { describe, it, expect } from 'vitest'
import { renderWithProviders, screen } from '../test/test-utils'
import userEvent from '@testing-library/user-event'
import Navbar from './Navbar'

describe('Navbar', () => {
  it('renders core nav links', () => {
    renderWithProviders(<Navbar />)
    expect(screen.getAllByRole('link', { name: /home/i }).length).toBeGreaterThan(0)
    expect(screen.getAllByRole('link', { name: /products/i }).length).toBeGreaterThan(0)
  })

  it('toggles the mobile menu button aria-expanded', async () => {
    renderWithProviders(<Navbar />)
    const trigger = screen.getByRole('button', { name: /open menu/i })
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    await userEvent.click(trigger)
    const closeTrigger = screen.getByRole('button', { name: /close menu/i })
    expect(closeTrigger).toHaveAttribute('aria-expanded', 'true')
  })

  it('locks body scroll while mobile menu is open', async () => {
    renderWithProviders(<Navbar />)
    expect(document.body.style.overflow).not.toBe('hidden')
    await userEvent.click(screen.getByRole('button', { name: /open menu/i }))
    expect(document.body.style.overflow).toBe('hidden')
  })
})
