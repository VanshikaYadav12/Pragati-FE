import axios from 'axios'
import type { QuoteFormValues } from './validateQuote'

export type CreateLeadPayload = {
  first_name: string
  last_name: string
  company_name: string
  phone_number: string
  email: string
  message: string
}

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '') ?? ''
const LEADS_URL = `${API_BASE_URL}/api/v1/leads`

export function buildCreateLeadPayload(values: QuoteFormValues): CreateLeadPayload {
  const quantityLine = values.badges.trim()
    ? `Estimated quantity: ${values.badges.trim()}`
    : ''
  const message = [values.message.trim(), quantityLine].filter(Boolean).join('\n\n')

  return {
    first_name: values.firstName.trim(),
    last_name: values.lastName.trim(),
    company_name: values.company.trim(),
    phone_number: values.phoneNumber.trim(),
    email: values.email.trim(),
    message,
  }
}

export async function createLead(values: QuoteFormValues) {
  const payload = buildCreateLeadPayload(values)
  try {
    await axios.post(LEADS_URL, payload, {
      headers: {
        'Content-Type': 'application/json',
        'ngrok-skip-browser-warning': 'true',
      },
    })
  } catch (error) {
    const message =
      (axios.isAxiosError(error) &&
        (error.response?.data?.message ||
          error.response?.data?.detail ||
          error.message)) ||
      'Unable to submit your request. Please try again.'
    throw new Error(message, { cause: error })
  }
}
