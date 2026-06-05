import type { ReactNode } from 'react'
import { cx } from '../../lib/cx'

type PillProps = {
  icon?: ReactNode
  children: ReactNode
  className?: string
}

export default function Pill({ icon, children, className = '' }: PillProps) {
  return (
    <span
      className={cx(
        'inline-flex items-center gap-2 rounded-full border border-brand-100 bg-cream-100/80 px-3 py-1 text-[11px] font-semibold tracking-[0.18em] uppercase text-brand-700',
        className,
      )}
    >
      {icon && <span className="text-brand-500">{icon}</span>}
      {children}
    </span>
  )
}
