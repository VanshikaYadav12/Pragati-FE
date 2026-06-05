import { cx } from '../../lib/cx'

type SectionHeadingProps = {
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  italicWord?: string
  className?: string
}

export default function SectionHeading({
  title,
  subtitle,
  align = 'left',
  italicWord,
  className = '',
}: SectionHeadingProps) {
  const alignment =
    align === 'center' ? 'items-center text-center' : 'items-start text-left'
  return (
    <div className={cx('flex flex-col gap-2', alignment, className)}>
      <h2 className="font-display text-3xl leading-tight text-ink-900 sm:text-4xl">
        {title}
        {italicWord && (
          <>
            {' '}
            <span className="font-display italic text-brand-700">{italicWord}</span>
          </>
        )}
      </h2>
      {subtitle && (
        <p className="max-w-xl text-[15px] leading-relaxed text-ink-700/70">
          {subtitle}
        </p>
      )}
    </div>
  )
}
