import { useEffect, useState } from 'react'
import type { MouseEvent } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Button from './ui/Button'
import Icon from './ui/Icon'
import Logo from './ui/Logo'

type NavLink = { label: string; to: string }

const LINKS: readonly NavLink[] = [
  { label: 'Home', to: '/' },
  { label: 'Products', to: '/catalog' },
  { label: 'FAQs', to: '/#faqs' },
  { label: 'Contact Us', to: '/#contact-us' },
]

export default function Navbar() {
  const location = useLocation()
  const locationKey = `${location.pathname}${location.hash}`
  const [open, setOpen] = useState(false)
  const [trackedKey, setTrackedKey] = useState(locationKey)
  if (trackedKey !== locationKey) {
    setTrackedKey(locationKey)
    if (open) setOpen(false)
  }

  useEffect(() => {
    const original = document.body.style.overflow
    document.body.style.overflow = open ? 'hidden' : original
    return () => {
      document.body.style.overflow = original
    }
  }, [open])

  const scrollToHashTarget = (hash: string) => {
    const target = document.getElementById(hash.replace('#', ''))
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleNavClick =
    (to: string) => (event: MouseEvent<HTMLAnchorElement>) => {
      const [targetPath = '/', targetId] = to.split('#')
      if (!targetId) {
        setOpen(false)
        return
      }

      const targetHash = `#${targetId}`
      const normalizedPath = targetPath || location.pathname
      const isSameHash =
        location.pathname === normalizedPath && location.hash === targetHash

      if (isSameHash) {
        event.preventDefault()
        setOpen(false)
        scrollToHashTarget(targetHash)
        return
      }

      setOpen(false)
    }

  return (
    <header className="nav-container sticky top-0 z-30 border-b border-brand-100/60 bg-cream-50/85 backdrop-blur transition-shadow duration-300 hover:shadow-soft">
      <nav className="flex w-full w-full items-center justify-between gap-4 px-4 py-3 sm:py-4 sm:px-5 lg:px-10">
        {/* Left Column: Logo & Brand Name */}
        <div className="flex flex-1 items-center justify-start min-w-0 shrink-0">
          <div className="flex shrink-0 items-center transition-transform duration-300 hover:scale-[1.03] min-w-0">
            <Logo size="lg" showWordmark={false} className="shrink-0" />
            <div className="ml-2 xs:ml-3 flex flex-col justify-center min-w-0 items-start">
              <span className="font-display font-semibold uppercase leading-none text-[13px] xs:text-base sm:text-lg lg:text-xl text-ink-900 shrink-0 select-none tracking-[0.14em] xs:tracking-[0.2em] lg:tracking-[0.28em]">
                Pragati Impressions
              </span>
              <span
                className="flex items-center gap-1 sm:gap-2 text-[9px] xs:text-[11px] sm:text-xs lg:text-sm font-semibold mt-1.5 lg:mt-2 text-brand-700 shrink-0 select-none"
                style={{ letterSpacing: '0.13em' }}
              >
                <Icon name="spark" className="text-brand-500 h-3 w-3 xs:h-3.5 xs:w-3.5 sm:h-4 sm:w-4 mr-0.5 sm:mr-1 shrink-0" />
                <span className="font-semibold italic shrink-0">A House of Publicity</span>
              </span>
              <div className="h-[2px] sm:h-[3px] w-full max-w-[100px] xs:max-w-[140px] sm:max-w-[180px] lg:max-w-[240px] bg-brand-700 mt-1.5 rounded shrink-0" />
            </div>
          </div>
        </div>

        {/* Middle Column: Nav Links */}
        <ul className="hidden items-center justify-center md:gap-4 lg:gap-6 xl:gap-9 text-xs lg:text-sm font-semibold text-ink-900/85 md:flex shrink-0">
          {LINKS.map((link) => (
            <li key={link.to} className="shrink-0">
              <Link
                to={link.to}
                onClick={handleNavClick(link.to)}
                className="link-underline transition-colors hover:text-brand-700"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right Column: CTA & Mobile Menu Toggle */}
        <div className="flex flex-1 items-center justify-end gap-3 shrink-0">
          <div className="hidden md:block">
            <Button
              as={Link}
              to="/#contact-us"
              onClick={handleNavClick('/#contact-us')}
              size="md"
              className="shine-sweep px-3.5 py-2 text-xs lg:px-5 lg:py-2.5 lg:text-sm shrink-0"
            >
              Get Best Quote
            </Button>
          </div>

          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-ink-900 transition-colors hover:bg-brand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300 md:hidden shrink-0"
          >
            <Icon name={open ? 'close' : 'menu'} className="h-6 w-6 shrink-0" />
          </button>
        </div>
      </nav>

      <div
        id="mobile-nav"
        className={`md:hidden overflow-hidden border-t border-brand-100/60 bg-cream-50 transition-[max-height,opacity] duration-300 ease-out ${
          open ? 'max-h-[calc(100vh-5rem)] opacity-100' : 'max-h-0 opacity-0'
        }`}
        style={{ overflowY: open ? 'auto' : 'hidden' }}
      >
        <ul className="flex flex-col gap-1 px-4 py-3 text-base font-semibold text-ink-900">
          {LINKS.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                onClick={handleNavClick(link.to)}
                className="block rounded-md px-3 py-3 transition-colors hover:bg-brand-50 hover:text-brand-700"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li className="px-3 pt-2 pb-3">
            <Button
              as={Link}
              to="/#contact-us"
              onClick={handleNavClick('/#contact-us')}
              size="md"
              className="w-full justify-center"
            >
              Get Best Quote
            </Button>
          </li>
        </ul>
      </div>
    </header>
  )
}
