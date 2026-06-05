export type QuoteFormValues = {
  firstName: string
  lastName: string
  company: string
  phoneNumber: string
  email: string
  badges: string
  message: string
}

export type QuoteFormErrors = Partial<Record<keyof QuoteFormValues, string>>

export const EMPTY_QUOTE: QuoteFormValues = {
  firstName: '',
  lastName: '',
  company: '',
  phoneNumber: '',
  email: '',
  badges: '',
  message: '',
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^[+\d][\d\s()-]{6,19}$/

export function validateQuote(values: QuoteFormValues): QuoteFormErrors {
  const errors: QuoteFormErrors = {}

  if (!values.firstName.trim()) errors.firstName = 'First name is required.'
  else if (values.firstName.trim().length < 2)
    errors.firstName = 'Must be at least 2 characters.'

  if (!values.lastName.trim()) errors.lastName = 'Last name is required.'
  else if (values.lastName.trim().length < 2)
    errors.lastName = 'Must be at least 2 characters.'

  if (!values.company.trim()) errors.company = 'Company name is required.'

  if (!values.phoneNumber.trim()) errors.phoneNumber = 'Phone number is required.'
  else if (!PHONE_RE.test(values.phoneNumber.trim()))
    errors.phoneNumber = 'Enter a valid phone number with country code.'

  if (!values.email.trim()) errors.email = 'Email address is required.'
  else if (!EMAIL_RE.test(values.email.trim()))
    errors.email = 'Enter a valid email address.'

  const qty = Number(values.badges)
  if (!values.badges.trim()) errors.badges = 'Estimated quantity is required.'
  else if (!Number.isFinite(qty) || !Number.isInteger(qty))
    errors.badges = 'Must be a whole number.'
  else if (qty < 500) errors.badges = 'Minimum order is 500 units.'
  else if (qty > 100000) errors.badges = 'For 100k+ units, please email us.'

  if (values.message && values.message.length > 1000)
    errors.message = 'Please keep your message under 1000 characters.'

  return errors
}
