import { Link } from 'react-router-dom'
import logoSrc from '../../assets/pragati-logo.png'
import { cx } from '../../lib/cx'

type LogoSize = 'sm' | 'md' | 'lg'
type LogoTone = 'dark' | 'light'

const SIZES: Record<LogoSize, { img: string; text: string }> = {
  sm: { img: 'h-10 w-10 shrink-0', text: 'text-sm' },
  md: { img: 'h-12 w-12 shrink-0', text: 'text-base' },
  lg: { img: 'h-12 w-12 xs:h-14 xs:w-14 sm:h-16 sm:w-16 lg:h-[72px] lg:w-[72px] shrink-0', text: 'text-sm xs:text-base sm:text-lg lg:text-xl' },
}

const TONES: Record<LogoTone, string> = {
  dark: 'text-ink-900',
  light: 'text-cream-50',
}

type LogoProps = {
  size?: LogoSize
  tone?: LogoTone
  to?: string
  showWordmark?: boolean
  className?: string
}

export default function Logo({
  size = 'md',
  tone = 'dark',
  to = '/',
  showWordmark = true,
  className = '',
}: LogoProps) {
  const s = SIZES[size]
  return (
    <Link
      to={to}
      aria-label="Pragati Impressions — Home"
      className={cx(
        'inline-flex items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300 shrink-0',
        className,
      )}
    >
      <img
        src={logoSrc}
        alt="Pragati Impressions logo"
        className={cx(s.img, 'rounded-full bg-black object-contain ring-2 ring-white/70 shadow-soft')}
        loading="eager"
        decoding="async"
      />
      {showWordmark && (
        <span
          className={cx(
            'font-display font-semibold tracking-[0.28em] uppercase leading-none',
            s.text,
            TONES[tone],
          )}
        >
          Pragati Impressions
        </span>
      )}
    </Link>
  )
}
