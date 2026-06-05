import { useId, useState } from 'react'
import Icon from './ui/Icon'
import { cx } from '../lib/cx'

type FaqItemProps = {
  question: string
  answer: string
  defaultOpen?: boolean
}

export default function FaqItem({ question, answer, defaultOpen = false }: FaqItemProps) {
  const [open, setOpen] = useState(defaultOpen)
  const panelId = useId()
  const buttonId = `${panelId}-trigger`

  return (
    <div
      className={cx(
        'overflow-hidden rounded-xl border bg-white transition-all duration-300',
        open
          ? 'border-brand-200 shadow-card'
          : 'border-brand-100/70 shadow-soft hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-card',
      )}
    >
      <button
        type="button"
        id={buttonId}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-ink-900 transition-colors hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300 sm:px-6 sm:py-5"
      >
        <span className="font-display text-[15px] font-semibold sm:text-base">
          {question}
        </span>
        <span
          className={cx(
            'grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700 transition-transform duration-300',
            open ? 'rotate-180' : 'rotate-0',
          )}
        >
          <Icon name="chevronDown" className="h-4 w-4" />
        </span>
      </button>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={cx(
          'grid transition-[grid-template-rows] duration-300 ease-in-out',
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
        )}
      >
        <div className="overflow-hidden">
          <p className="px-5 pb-5 text-[14px] leading-relaxed text-ink-700/75 sm:px-6 sm:pb-6">
            {answer}
          </p>
        </div>
      </div>
    </div>
  )
}
