import { describe, it, expect } from 'vitest'
import { validateQuote, EMPTY_QUOTE } from './validateQuote'

describe('validateQuote', () => {
  it('reports required field errors on an empty form', () => {
    const errs = validateQuote(EMPTY_QUOTE)
    expect(errs.firstName).toBeTruthy()
    expect(errs.lastName).toBeTruthy()
    expect(errs.company).toBeTruthy()
    expect(errs.phoneNumber).toBeTruthy()
    expect(errs.email).toBeTruthy()
    expect(errs.badges).toBeTruthy()
  })

  it('rejects invalid email addresses', () => {
    const errs = validateQuote({ ...EMPTY_QUOTE, email: 'not-an-email' })
    expect(errs.email).toMatch(/valid email/i)
  })

  it('rejects invalid phone numbers', () => {
    const errs = validateQuote({ ...EMPTY_QUOTE, phoneNumber: 'abc' })
    expect(errs.phoneNumber).toMatch(/phone/i)
  })

  it('enforces the minimum order quantity of 500', () => {
    const errs = validateQuote({ ...EMPTY_QUOTE, badges: '100' })
    expect(errs.badges).toMatch(/minimum/i)
  })

  it('rejects non-integer quantities', () => {
    const errs = validateQuote({ ...EMPTY_QUOTE, badges: '12.5' })
    expect(errs.badges).toMatch(/whole number/i)
  })

  it('returns no errors for a valid submission', () => {
    const errs = validateQuote({
      firstName: 'Aarav',
      lastName: 'Sharma',
      company: 'Luminate Co.',
      phoneNumber: '+91 9876543210',
      email: 'aarav@luminate.co',
      badges: '500',
      message: 'Looking forward to working together.',
    })
    expect(errs).toEqual({})
  })

  it('caps message length at 1000 characters', () => {
    const errs = validateQuote({ ...EMPTY_QUOTE, message: 'x'.repeat(1500) })
    expect(errs.message).toMatch(/1000/i)
  })
})
