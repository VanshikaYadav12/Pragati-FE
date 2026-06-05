import { describe, it, expect, vi } from 'vitest'
import { renderWithProviders, screen } from '../../test/test-utils'
import userEvent from '@testing-library/user-event'
import { Link } from 'react-router-dom'
import Button from './Button'

describe('Button', () => {
  it('renders as a <button> by default and fires onClick', async () => {
    const onClick = vi.fn()
    renderWithProviders(<Button onClick={onClick}>Click me</Button>)
    const btn = screen.getByRole('button', { name: /click me/i })
    expect(btn.tagName).toBe('BUTTON')
    await userEvent.click(btn)
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('supports polymorphic `as` for Link', () => {
    renderWithProviders(
      <Button as={Link} to="/catalog">
        Go
      </Button>,
    )
    const link = screen.getByRole('link', { name: /go/i })
    expect(link).toHaveAttribute('href', '/catalog')
  })

  it('applies variant + size classes', () => {
    renderWithProviders(
      <Button variant="outline" size="lg">
        Outline
      </Button>,
    )
    const btn = screen.getByRole('button', { name: /outline/i })
    expect(btn.className).toMatch(/border-brand-200/)
    expect(btn.className).toMatch(/px-7/)
  })
})
