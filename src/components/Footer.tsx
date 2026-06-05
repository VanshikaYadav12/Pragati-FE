import { Link } from 'react-router-dom'
import {
  FaEnvelope,
  FaGlobe,
  FaInstagram,
  FaMapMarkerAlt,
  FaWhatsapp,
  FaYoutube,
} from 'react-icons/fa'
import type { IconType } from 'react-icons'
import { Link as LinkIcon, Mail, Phone } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import Logo from './ui/Logo'
import Icon from './ui/Icon'

type FooterLink = { label: string; to: string; isExternal?: boolean; isHash?: boolean }

const COLS: ReadonlyArray<{
  title: string
  HeadingIcon: IconType
  ItemIcon: LucideIcon
  headingIconClassName: string
  items: readonly FooterLink[]
}> = [
  {
    title: 'WhatsApp',
    HeadingIcon: FaWhatsapp,
    ItemIcon: Phone,
    headingIconClassName: 'text-[#25D366]',
    items: [
      { label: '8882232131', to: 'https://wa.me/918882232131', isExternal: true },
      { label: '9810314383', to: 'https://wa.me/919810314383', isExternal: true },
      { label: '9711853379', to: 'https://wa.me/919711853379', isExternal: true },
    ],
  },
  {
    title: 'Website',
    HeadingIcon: FaGlobe,
    ItemIcon: LinkIcon,
    headingIconClassName: 'text-sky-300',
    items: [
      { label: 'www.pragatiimpressions.com', to: 'https://www.pragatiimpressions.com', isExternal: true },
    ],
  },
]

const EMAILS = [
  'Info@pragatiimpressions.com',
  'Info@pragatistamps.com',
] as const

const SOCIAL_LINKS = [
  {
    label: 'YouTube',
    href: 'https://youtube.com/@pragatistamps5815?si=JP0sc41hrNOZD1yD',
    Icon: FaYoutube,
    className: 'text-red-500',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/pragatiimpressions?igsh=MWNyYWozMnptMW01cg==',
    Icon: FaInstagram,
    className: 'text-pink-400',
  },
] as const

const itemIconClassName = 'h-4 w-4 shrink-0 text-gray-300'

export default function Footer() {
  const handleHashLinkClick = (to: string) => {
    const [, targetId] = to.split('#')
    if (!targetId || window.location.pathname !== '/') return

    const target = document.getElementById(targetId)
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <footer className="bg-ink-900 text-cream-100">
      <div className="grid w-full items-start gap-x-12 gap-y-10 px-4 py-14 sm:px-5 lg:grid-cols-[1.05fr_2.95fr] lg:px-10">
        <div className="flex min-w-0 flex-col items-start gap-5">
          <div className="flex w-full max-w-full min-w-0 items-center">
            <Logo size="lg" tone="light" showWordmark={false} className="shrink-0" />
            <div className="ml-2 flex min-w-0 flex-col items-start justify-center xs:ml-3">
              <span className="font-display text-[13px] font-semibold uppercase leading-none tracking-[0.14em] text-cream-50 xs:text-base xs:tracking-[0.2em] sm:text-lg lg:text-xl lg:tracking-[0.28em]">
                Pragati Impressions
              </span>
              <span
                className="mt-1.5 flex items-center gap-1 text-[9px] font-semibold text-brand-300 xs:text-[11px] sm:gap-2 sm:text-xs lg:mt-2 lg:text-sm"
                style={{ letterSpacing: '0.13em' }}
              >
                <Icon name="spark" className="mr-0.5 h-3 w-3 shrink-0 text-brand-300 xs:h-3.5 xs:w-3.5 sm:mr-1 sm:h-4 sm:w-4" />
                <span className="shrink-0 font-semibold italic">A House of Publicity</span>
              </span>
              <div className="mt-1.5 h-[2px] w-full max-w-[100px] shrink-0 rounded bg-brand-300 xs:max-w-[140px] sm:h-[3px] sm:max-w-[180px] lg:max-w-[240px]" />
            </div>
          </div>

          <div className="ml-[46px] flex max-w-sm items-start gap-3 text-sm font-semibold leading-relaxed text-cream-100/70 xs:ml-[60px] sm:ml-[76px] lg:ml-[84px]">
            <FaMapMarkerAlt className="mt-1 h-4 w-4 shrink-0 text-red-500" aria-hidden="true" />
            <p>
              31 B, Street No. -4,
              <br />
              Mohan Park, West Guru Angad Nagar,
              <br />
              Delhi - 110009, India
            </p>
          </div>
        </div>

        <div className="grid min-w-0 gap-x-4 gap-y-8 sm:grid-cols-3 lg:gap-x-5">
          {COLS.map((col) => (
            <div key={col.title} className="flex min-w-0 flex-col gap-3">
              <h4 className="inline-flex items-center gap-2 font-display text-base font-bold tracking-widest uppercase text-cream-50">
                <col.HeadingIcon className={`h-5 w-5 shrink-0 ${col.headingIconClassName}`} aria-hidden="true" />
                {col.title}
              </h4>
              <ul className="flex flex-col gap-2 text-sm font-bold text-cream-100/75">
                {col.items.map((item) => (
                  <li key={item.label}>
                    {item.isExternal ? (
                      <a
                        href={item.to}
                        target="_blank"
                        rel="noreferrer"
                        className="link-underline inline-flex max-w-full items-center gap-2 break-all transition-all duration-300 hover:translate-x-0.5 hover:text-cream-50"
                      >
                        <col.ItemIcon
                          className={itemIconClassName}
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                        {item.label}
                      </a>
                    ) : (
                      <Link
                        to={item.to}
                        onClick={() => item.isHash && handleHashLinkClick(item.to)}
                        className="link-underline inline-flex max-w-full items-center gap-2 break-all transition-all duration-300 hover:translate-x-0.5 hover:text-cream-50"
                      >
                        <col.ItemIcon
                          className={itemIconClassName}
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
                {col.title === 'Website' &&
                  SOCIAL_LINKS.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        className="link-underline inline-flex max-w-full items-center gap-2 break-all transition-all duration-300 hover:translate-x-0.5 hover:text-cream-50"
                      >
                        <item.Icon className={`h-4 w-4 shrink-0 ${item.className}`} aria-hidden="true" />
                        {item.label}
                      </a>
                    </li>
                  ))}
              </ul>
            </div>
          ))}

          <div className="flex min-w-0 flex-col gap-3">
            <h4 className="inline-flex items-center gap-2 font-display text-base font-bold tracking-widest uppercase text-cream-50">
              <FaEnvelope className="h-5 w-5 shrink-0 text-cream-100/80" aria-hidden="true" />
              E MAIL
            </h4>
            <ul className="flex flex-col gap-2 text-sm font-bold text-cream-100/75">
              {EMAILS.map((email) => (
                <li key={email} className="leading-relaxed">
                  <a
                    href={`mailto:${email}`}
                    className="link-underline inline-flex max-w-full items-center gap-2 break-all transition-colors hover:text-cream-50"
                  >
                    <Mail
                      className={itemIconClassName}
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                    {email}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-[1500px] flex-col items-center justify-between gap-2 px-4 py-5 text-center text-[12px] text-cream-100/50 sm:flex-row sm:text-left sm:px-5 lg:px-6">
          <span>© {new Date().getFullYear()} Pragati Impressions, Inc. All rights reserved.</span>
          <span>Hand-crafted with care · India</span>
        </div>
      </div>
    </footer>
  )
}
