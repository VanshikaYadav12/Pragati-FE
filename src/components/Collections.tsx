import { Link } from 'react-router-dom'
import Icon from './ui/Icon'
import ProductCard from './ProductCard'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import useProductCatalog from '../context/useProductCatalog'

export default function Collections() {
  const { products } = useProductCatalog()
  const featuredOrder = [
    'LED Badges',
    'LED ID Card/Clip Badge',
    'National Flag',
    'Political Party Flag',
  ]
  const featured = featuredOrder
    .map((title) => products.find((product) => product.title === title))
    .filter((product) => product !== undefined)

  return (
    <section id="collections" className="bg-cream-50 scroll-mt-20">
      <div className="mx-auto max-w-[1500px] px-4 py-20 sm:px-5 lg:px-6">
        <Reveal className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            title="Our Premium"
            italicWord="Collections"
            subtitle="Precision-engineered badges designed for take-your-breath impressions, anywhere."
          />
          <Link
            to="/catalog"
            className="group inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:text-brand-800"
          >
            Browse all
            <Icon
              name="arrowRight"
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:gap-6 xl:grid-cols-4 xl:gap-5 items-stretch">
          {featured.map((p, idx) => (
            <Reveal key={p.id} delay={idx * 140}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
