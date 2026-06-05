import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Field from './Field'

describe('Field', () => {
  it('renders an accessible input with its label', () => {
    render(<Field id="email" label="Email" type="email" />)
    const input = screen.getByLabelText(/email/i)
    expect(input).toBeInTheDocument()
    expect(input).toHaveAttribute('type', 'email')
  })

  it('shows error message and sets aria-invalid', () => {
    render(<Field id="email" label="Email" error="Required" />)
    const input = screen.getByLabelText(/email/i)
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByRole('alert')).toHaveTextContent('Required')
    expect(input.getAttribute('aria-describedby')).toContain('email-error')
  })

  it('renders a textarea when as="textarea"', async () => {
    render(<Field id="msg" label="Message" as="textarea" />)
    const ta = screen.getByLabelText(/message/i)
    expect(ta.tagName).toBe('TEXTAREA')
    await userEvent.type(ta, 'hi')
    expect((ta as HTMLTextAreaElement).value).toBe('hi')
  })

  it('renders a select with options when as="select"', () => {
    render(
      <Field
        id="cat"
        label="Category"
        as="select"
        options={[
          { value: 'a', label: 'A' },
          { value: 'b', label: 'B' },
        ]}
      />,
    )
    expect(screen.getByLabelText(/category/i).tagName).toBe('SELECT')
    expect(screen.getAllByRole('option')).toHaveLength(2)
  })
})
