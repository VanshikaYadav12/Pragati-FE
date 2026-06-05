import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import Icon from '../components/ui/Icon'
import Reveal from '../components/ui/Reveal'
import Seo from '../components/Seo'
import useProductCatalog from '../context/useProductCatalog'
import { cx } from '../lib/cx'

type Filter =
  | 'ALL'
  | 'NAME BADGES'
  | 'GIFTING'
  | 'STICKERS'
  | 'PINS'
  | 'STAGE'
  | 'RELIGIOUS'
  | 'OTHER PRODUCTS'

const FILTERS: readonly Filter[] = [
  'ALL',
  'NAME BADGES',
  'GIFTING',
  'STICKERS',
  'PINS',
  'STAGE',
  'RELIGIOUS',
  'OTHER PRODUCTS',
]

const HOME_PRODUCT_TITLES = [
  'LED Badges',
  'LED ID Card',
  'National Flag',
  'Political Party Flag',
] as const

const FILTER_PRODUCTS: Record<Exclude<Filter, 'ALL' | 'OTHER PRODUCTS'>, readonly string[]> = {
  'NAME BADGES': ['LED Badges'],
  GIFTING: ['Promotional Keychains', 'Political Patkas/Scarfs'],
  STICKERS: ['Fridge Magnet'],
  PINS: ['Customized Badges'],
  STAGE: ['Promotional Flags', 'National Flag'],
  RELIGIOUS: ['Religious Flags'],
}

export default function Catalog() {
  const [filter, setFilter] = useState<Filter>('ALL')
  const { products, addProductImages } = useProductCatalog()

  const visible = useMemo(
    () =>
      filter === 'ALL'
        ? products
        : filter === 'OTHER PRODUCTS'
          ? products.filter((p) => !HOME_PRODUCT_TITLES.includes(p.title as typeof HOME_PRODUCT_TITLES[number]))
          : products.filter((p) => FILTER_PRODUCTS[filter].includes(p.title)),
    [filter, products],
  )

  return (
    <section className="bg-cream-50">
      <Seo
        title="Product Catalog"
        path="/catalog"
        description="Browse every illuminated badge, pin, pendant, and plaque crafted by Pragati Impressions. Tap any product to start a customization request."
      />
      <div className="mx-auto max-w-[1500px] px-4 pt-14 pb-20 sm:px-5 lg:px-6">
        <div className="mb-10 flex flex-col gap-6">
          <Link
            to="/"
            className="group inline-flex w-fit items-center gap-1 text-sm font-medium text-brand-700 hover:text-brand-800 animate-fade-up"
          >
            <Icon name="arrowRight" className="h-4 w-4 rotate-180 transition-transform duration-300 group-hover:-translate-x-1" />
            Back to home
          </Link>

          <div className="flex flex-col gap-3">
            <h1
              className="font-display text-4xl leading-tight text-ink-900 sm:text-5xl animate-fade-up"
              style={{ animationDelay: '180ms' }}
            >
              The full{' '}
              <span className="italic text-shimmer">Pragati</span>{' '}
              product line
            </h1>
            <p
              className="max-w-2xl text-[15px] leading-relaxed text-ink-700/70 animate-fade-up"
              style={{ animationDelay: '300ms' }}
            >
              Every badge, pin, pendant and plaque we craft — illuminated by hand,
              finished to last. Tap any product to start a customization request.
            </p>
          </div>
        </div>

        <div
          role="group"
          aria-label="Filter products by category"
          className="mb-8 flex flex-wrap gap-2 animate-fade-up"
          style={{ animationDelay: '420ms' }}
        >
          {FILTERS.map((f) => {
            const active = filter === f
            return (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                aria-pressed={active}
                className={cx(
                  'rounded-full border px-3.5 py-1.5 text-[12px] font-semibold tracking-[0.12em] uppercase transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300',
                  active
                    ? 'scale-105 border-brand-500 bg-brand-500 text-cream-50 shadow-soft'
                    : 'border-brand-100 bg-white text-brand-700 hover:-translate-y-0.5 hover:border-brand-200 hover:bg-brand-50 hover:shadow-soft',
                )}
              >
                {f}
              </button>
            )
          })}
        </div>

        <p
          key={`count-${filter}-${visible.length}`}
          className="mb-6 text-[12px] font-semibold tracking-[0.18em] uppercase text-ink-700/60 animate-fade-in"
        >
          Showing {visible.length} {visible.length === 1 ? 'product' : 'products'}
          {filter !== 'ALL' && <span className="normal-case"> in {filter}</span>}
        </p>

        {visible.length === 0 ? (
          <p className="rounded-xl border border-brand-100 bg-white px-5 py-8 text-center text-sm text-ink-700/70 animate-fade-up">
            No products match this filter yet — try another category.
          </p>
        ) : (
          <div key={filter} className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {visible.map((p, idx) => (
              <Reveal key={p.id} delay={idx * 80}>
                <ProductCard
                  product={p}
                  showImageUpload
                  onImagesUpload={addProductImages}
                />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
