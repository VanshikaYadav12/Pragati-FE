import { Link } from 'react-router-dom'
import Button from '../components/ui/Button'
import Icon from '../components/ui/Icon'
import Pill from '../components/ui/Pill'
import Seo from '../components/Seo'

export default function NotFound() {
  return (
    <section className="bg-cream-50">
      <Seo
        title="Page Not Found"
        path="/404"
        description="The page you are looking for could not be found."
        noindex
      />
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-6 py-24 text-center">
        <div className="animate-fade-up">
          <Pill icon={<Icon name="spark" className="h-3.5 w-3.5 animate-spin-slow" />}>
            Error 404
          </Pill>
        </div>
        <h1
          className="font-display text-5xl leading-tight text-ink-900 sm:text-6xl animate-fade-up"
          style={{ animationDelay: '120ms' }}
        >
          This light{' '}
          <span className="italic text-shimmer">isn&apos;t on</span>.
        </h1>
        <p
          className="max-w-xl text-[15px] leading-relaxed text-ink-700/70 animate-fade-up"
          style={{ animationDelay: '240ms' }}
        >
          We couldn&apos;t find the page you were looking for. It may have moved, or
          the link might be slightly off. Let&apos;s get you back to something
          shining.
        </p>
        <div
          className="flex flex-wrap items-center justify-center gap-3 animate-fade-up"
          style={{ animationDelay: '360ms' }}
        >
          <Button as={Link} to="/" size="lg" className="shine-sweep">
            Back to home
          </Button>
          <Button as={Link} to="/catalog" size="lg" variant="outline">
            Browse the catalog
          </Button>
        </div>
      </div>
    </section>
  )
}
