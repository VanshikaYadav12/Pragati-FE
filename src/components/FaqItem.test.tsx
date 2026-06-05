import { describe, it, expect } from 'vitest'
import { renderWithProviders, screen } from '../test/test-utils'
import userEvent from '@testing-library/user-event'
import FaqItem from './FaqItem'

describe('FaqItem', () => {
  it('starts collapsed and toggles open on click', async () => {
    renderWithProviders(<FaqItem question="Q?" answer="An answer." />)
    const trigger = screen.getByRole('button', { name: 'Q?' })
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    await userEvent.click(trigger)
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText('An answer.')).toBeInTheDocument()
  })

  it('respects defaultOpen', () => {
    renderWithProviders(
      <FaqItem question="Q?" answer="An answer." defaultOpen />,
    )
    expect(screen.getByRole('button', { name: 'Q?' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
  })

  it('wires aria-controls to the panel id', () => {
    renderWithProviders(<FaqItem question="Q?" answer="An answer." />)
    const trigger = screen.getByRole('button', { name: 'Q?' })
    const controls = trigger.getAttribute('aria-controls')
    expect(controls).toBeTruthy()
    const panel = document.getElementById(controls!)
    expect(panel).not.toBeNull()
    expect(panel).toHaveAttribute('role', 'region')
  })
})
