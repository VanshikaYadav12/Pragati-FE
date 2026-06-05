import { Link } from 'react-router-dom'
import Button from './ui/Button'
import LedBadgeMockup from './ui/LedBadgeMockup'
import pragatiLogo from '../assets/pragati-logo.png'

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      {/* Single soft ambient blob — keeps the section "alive" without
          competing with the headline, badge glow, and stagger animations. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-brand-100/40 blur-3xl animate-float"
      />

      <div className="relative mx-auto grid max-w-[1500px] gap-12 px-4 pt-14 pb-20 sm:px-5 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:px-6">
        <div className="flex flex-col gap-7">
          <h1 className="font-display text-5xl leading-[1.05] text-ink-900 sm:text-6xl">
            <span
              className="block animate-fade-up"
              style={{ animationDelay: '180ms' }}
            >
              Pragati Impressions:
            </span>
            <span
              className="block italic text-shimmer animate-fade-up"
              style={{ animationDelay: '320ms' }}
            >
              Luminous Elegance
            </span>
            <span
              className="block animate-fade-up"
              style={{ animationDelay: '460ms' }}
            >
              in Every Product
            </span>
          </h1>

          <p
            className="max-w-lg text-base leading-relaxed text-ink-700/75 animate-fade-up"
            style={{ animationDelay: '600ms' }}
          >
          <h4>Elevate your brand with high-fidelity floating LED badges and ID Cards. Your One-Stop Destination for Promotional & Event Branding Products. Premium Promotional Products Designed to Make Your Brand Stand Out.</h4>
           
          </p>

          <div
            className="flex flex-wrap items-center gap-3 animate-fade-up"
            style={{ animationDelay: '740ms' }}
          >
            <Button size="lg" as={Link} to="/catalog" className="shine-sweep">
              View Product Line
            </Button>
            <Button size="lg" variant="outline" as="a" href="#contact-us">
              Get Quote
            </Button>
          </div>
        </div>

        <div
          className="relative animate-scale-in"
          style={{ animationDelay: '300ms' }}
        >
          {/* No outer float wrapper here: the badge already pulses internally
              (back-glow + bottom shadow). Adding bob on top oversells it. */}
          <LedBadgeMockup
            variant="hero"
            label="PRAGATI"
            image={pragatiLogo}
            isClickable
          />
        </div>
      </div>
    </section>
  )
}
