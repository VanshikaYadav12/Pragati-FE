import { describe, it, expect, vi } from 'vitest'
import { renderWithProviders, screen, waitFor } from '../test/test-utils'
import userEvent from '@testing-library/user-event'
import QuoteForm from './QuoteForm'

describe('QuoteForm', () => {
  it('shows validation errors after a blank submit and does not call onSubmit', async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined)
    renderWithProviders(<QuoteForm onSubmit={onSubmit} />)
    await userEvent.click(
      screen.getByRole('button', { name: /request your quote/i }),
    )
    expect(onSubmit).not.toHaveBeenCalled()
    expect(await screen.findByText(/first name is required/i)).toBeInTheDocument()
    expect(screen.getByText(/email address is required/i)).toBeInTheDocument()
  })

  it('submits successfully when all fields are valid', async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined)
    renderWithProviders(<QuoteForm onSubmit={onSubmit} />)

    await userEvent.type(screen.getByLabelText(/first name/i), 'Aarav')
    await userEvent.type(screen.getByLabelText(/last name/i), 'Sharma')
    await userEvent.type(screen.getByLabelText(/company name/i), 'Luminate Co.')
    await userEvent.type(
      screen.getByLabelText(/phone number/i),
      '+91 9876543210',
    )
    await userEvent.type(
      screen.getByLabelText(/email address/i),
      'aarav@luminate.co',
    )
    await userEvent.type(screen.getByLabelText(/estimated quantity/i), '100')

    await userEvent.click(
      screen.getByRole('button', { name: /request your quote/i }),
    )

    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1))
    expect(onSubmit.mock.calls[0]![0].values).toMatchObject({
      firstName: 'Aarav',
      email: 'aarav@luminate.co',
      badges: '100',
    })
    expect(
      await screen.findByText(/thanks! we received your request/i),
    ).toBeInTheDocument()
  })

  it('surfaces inline errors for invalid email on blur', async () => {
    renderWithProviders(<QuoteForm />)
    const email = screen.getByLabelText(/email address/i)
    await userEvent.type(email, 'not-an-email')
    await userEvent.tab()
    expect(await screen.findByText(/valid email address/i)).toBeInTheDocument()
  })
})
