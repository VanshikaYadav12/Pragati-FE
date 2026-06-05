import { useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import Button from './ui/Button'
import Field from './ui/Field'
import Icon from './ui/Icon'
import ImageUpload from './ui/ImageUpload'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import {
  EMPTY_QUOTE,
  validateQuote,
  type QuoteFormErrors,
  type QuoteFormValues,
} from '../lib/validateQuote'
import { createLead } from '../lib/leadsApi'

const PERKS = [
  'Custom LED branding products',
  'High-impact promotional displays',
  'Premium event publicity solutions',
  'Creative glow products for campaigns',
  'Fast production & worldwide delivery',
  'End-to-end branding & visibility support',
  'Exhibition displays that attract attention',
  'Eye-catching custom fabrication',
  'Reliable global logistics',
  'Trusted by brands across industries',
  'Trusted by 400+ brands globally',
] as const

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'success' }
  | { status: 'error'; message: string }

export type QuoteSubmitHandler = (payload: {
  values: QuoteFormValues
  assets: File[]
}) => Promise<void>

type QuoteFormProps = {
  /** Optional submit handler. Defaults to a simulated submit for local dev. */
  onSubmit?: QuoteSubmitHandler
}

const defaultSubmit: QuoteSubmitHandler = ({ values }) => createLead(values)

export default function QuoteForm({ onSubmit = defaultSubmit }: QuoteFormProps) {
  const [values, setValues] = useState<QuoteFormValues>(EMPTY_QUOTE)
  const [errors, setErrors] = useState<QuoteFormErrors>({})
  const [touched, setTouched] = useState<
    Partial<Record<keyof QuoteFormValues, boolean>>
  >({})
  const [brandAssets, setBrandAssets] = useState<File[]>([])
  const [submit, setSubmit] = useState<SubmitState>({ status: 'idle' })
  const honeypotRef = useRef<HTMLInputElement>(null)

  const handleChange = (key: keyof QuoteFormValues) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const next = { ...values, [key]: e.target.value }
      setValues(next)
      if (touched[key]) {
        setErrors(validateQuote(next))
      }
    }

  const handleBlur = (key: keyof QuoteFormValues) => () => {
    setTouched((t) => ({ ...t, [key]: true }))
    setErrors(validateQuote(values))
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (honeypotRef.current?.value) {
      setSubmit({ status: 'success' })
      return
    }
    const nextErrors = validateQuote(values)
    setErrors(nextErrors)
    setTouched({
      firstName: true,
      lastName: true,
      company: true,
      phoneNumber: true,
      email: true,
      badges: true,
      message: true,
    })
    if (Object.keys(nextErrors).length > 0) {
      const first = Object.keys(nextErrors)[0]
      if (first) document.getElementById(first)?.focus()
      return
    }

    setSubmit({ status: 'submitting' })
    try {
      await onSubmit({ values, assets: brandAssets })
      setSubmit({ status: 'success' })
      setValues(EMPTY_QUOTE)
      setBrandAssets([])
      setTouched({})
      window.setTimeout(() => setSubmit({ status: 'idle' }), 4000)
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Something went wrong. Please try again.'
      setSubmit({ status: 'error', message })
    }
  }

  const isSubmitting = submit.status === 'submitting'
  const submitLabel =
    submit.status === 'success'
      ? 'Quote Requested ✓'
      : isSubmitting
        ? 'Sending…'
        : brandAssets.length > 0
          ? `Request Your Quote (${brandAssets.length} ${
              brandAssets.length === 1 ? 'asset' : 'assets'
            } attached)`
          : 'Request Your Quote'

  return (
    <section id="contact-us" className="bg-cream-50 scroll-mt-20">
      <div className="mx-auto grid max-w-[1500px] gap-12 px-4 py-20 sm:px-5 lg:grid-cols-[1fr_1.2fr] lg:items-start lg:px-6">
        <div className="flex flex-col gap-7">
          <Reveal>
            <SectionHeading
              title="Ready to"
              italicWord="Glow?"
              subtitle="Join over 400+ growing brands lighting up the stage at every event we set foot on. Our dedicated team is ready to scope your vision."
            />
          </Reveal>

          <ul className="flex flex-col gap-3">
            {PERKS.map((perk, idx) => (
              <Reveal as="li" key={perk} delay={idx * 60}>
                <span className="group inline-flex items-center gap-3 text-[14px] text-ink-700/80 transition-colors hover:text-ink-900">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-brand-50 text-brand-700 transition-all duration-300 group-hover:scale-110 group-hover:bg-brand-100">
                    <Icon name="check" className="h-4 w-4" />
                  </span>
                  {perk}
                </span>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal
          as="form"
          delay={120}
          onSubmit={handleSubmit}
          noValidate
          aria-busy={isSubmitting}
          className="grid gap-5 rounded-2xl border border-brand-100/60 bg-white p-6 shadow-soft transition-shadow duration-500 hover:shadow-card sm:grid-cols-2 sm:p-8"
        >
          <Field
            id="firstName"
            name="firstName"
            label="First Name"
            placeholder="Aarav"
            autoComplete="given-name"
            value={values.firstName}
            onChange={handleChange('firstName')}
            onBlur={handleBlur('firstName')}
            error={touched.firstName ? errors.firstName : undefined}
            required
          />
          <Field
            id="lastName"
            name="lastName"
            label="Last Name"
            placeholder="Sharma"
            autoComplete="family-name"
            value={values.lastName}
            onChange={handleChange('lastName')}
            onBlur={handleBlur('lastName')}
            error={touched.lastName ? errors.lastName : undefined}
            required
          />
          <Field
            id="company"
            name="company"
            label="Company Name"
            placeholder="Luminate Co."
            autoComplete="organization"
            value={values.company}
            onChange={handleChange('company')}
            onBlur={handleBlur('company')}
            error={touched.company ? errors.company : undefined}
            required
          />
          <Field
            id="phoneNumber"
            name="phoneNumber"
            label="Phone Number"
            placeholder="+91 9876543210"
            type="tel"
            autoComplete="tel"
            value={values.phoneNumber}
            onChange={handleChange('phoneNumber')}
            onBlur={handleBlur('phoneNumber')}
            error={touched.phoneNumber ? errors.phoneNumber : undefined}
            required
          />
          <Field
            id="email"
            name="email"
            type="email"
            label="Email Address"
            placeholder="you@brand.com"
            autoComplete="email"
            value={values.email}
            onChange={handleChange('email')}
            onBlur={handleBlur('email')}
            error={touched.email ? errors.email : undefined}
            required
            className="sm:col-span-2"
          />
          <Field
            id="badges"
            name="badges"
            label="Estimated Quantity"
            type="number"
            min={500}
            placeholder="100"
            value={values.badges}
            onChange={handleChange('badges')}
            onBlur={handleBlur('badges')}
            error={touched.badges ? errors.badges : undefined}
            hint="Our minimum order is 500 units."
            required
            className="sm:col-span-2"
          />

          <ImageUpload
            label="Upload Brand Assets"
            hint="Drop logos, badges or reference shots — PNG, JPG, SVG, WEBP up to 5 MB each"
            onChange={setBrandAssets}
            className="sm:col-span-2"
          />

          <Field
            id="message"
            name="message"
            as="textarea"
            label="Message"
            placeholder="Tell us about your brand & event…"
            value={values.message}
            onChange={handleChange('message')}
            onBlur={handleBlur('message')}
            error={touched.message ? errors.message : undefined}
            className="sm:col-span-2"
          />

          {/* Honeypot — must remain empty for a real submission */}
          <div className="sm:col-span-2 hidden" aria-hidden="true">
            <label htmlFor="company_website" className="sr-only">
              Leave this field empty
            </label>
            <input
              ref={honeypotRef}
              id="company_website"
              name="company_website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          {submit.status === 'error' && (
            <p
              role="alert"
              className="sm:col-span-2 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-[13px] text-red-700"
            >
              {submit.message}
            </p>
          )}

          {submit.status === 'success' && (
            <p
              role="status"
              className="sm:col-span-2 flex items-center gap-2 rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-[13px] text-emerald-700 animate-fade-up"
            >
              <span className="grid h-5 w-5 place-items-center rounded-full bg-emerald-500 text-white animate-pop">
                <Icon name="check" className="h-3 w-3" />
              </span>
              Thanks! We received your request and will be in touch within one business day.
            </p>
          )}

          <div className="sm:col-span-2">
            <Button
              type="submit"
              size="lg"
              className="shine-sweep w-full"
              disabled={isSubmitting}
            >
              {submitLabel}
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
