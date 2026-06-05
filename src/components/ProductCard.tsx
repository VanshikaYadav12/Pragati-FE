import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from './ui/Button'
import Icon from './ui/Icon'
import ProductGalleryModal from './ProductGalleryModal'
import type { Product } from '../data/products'

type ProductCardProps = {
  product: Product
  showImageUpload?: boolean
  onImagesUpload?: (productId: string, files: FileList | File[]) => void
  ctaLabel?: string
  ctaTo?: string
}

export default function ProductCard({
  product,
  ctaLabel = 'Customize Now',
}: ProductCardProps) {
  const { id, label, title, description } = product
  const images = [...(product.images || [])]
  const navigate = useNavigate()
  const hasCardSlider =
    id === 'customized-badges' ||
    id === 'Fridge Magnet' ||
    id === 'Dome Mobile Stickers' ||
    id === 'LED Badges' ||
    id === 'LED ID Card' ||
    id === 'Political Party Flag' ||
    id === 'Political Patkas/Scarfs' ||
    id === 'Promotional Flags' ||
    id === 'Promotional Keychains' ||
    id === 'Religious Flags' ||
    id === 'Political Promotional Woolen Scarf' ||
    id === 'National Flag' ||
    id === 'Gandhi Caps'
  const displayImages = hasCardSlider ? images : images.slice(0, 1)
  const [galleryInitialIndex, setGalleryInitialIndex] = useState<number | null>(null)

  return (
    <article className="group lift flex flex-col overflow-hidden rounded-2xl border border-brand-100/60 bg-white shadow-soft transition-all duration-500 hover:border-brand-200 hover:shadow-card h-[480px] min-h-[480px] w-full">
      <ProductImageSlider
        images={displayImages}
        title={title}
        emptyLabel={label}
        onImageClick={(index) => setGalleryInitialIndex(index)}
      />
      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-lg font-semibold text-ink-900 transition-colors duration-300 group-hover:text-brand-700">
            {title}
          </h3>
        </div>
        {description && (
          <p className="text-[13px] leading-relaxed text-ink-700/65">
            {description}
          </p>
        )}
        <Button
          as="button"
          type="button"
          onClick={(e) => {
            e.preventDefault()
            const el = document.getElementById('contact-us')
            if (el) {
              el.scrollIntoView({ behavior: 'smooth', block: 'start' })
              return
            }
            navigate('/#contact-us')
          }}
          variant="outline"
          size="md"
          className="shine-sweep mt-auto w-full"
        >
          {ctaLabel}
        </Button>
      </div>
      {galleryInitialIndex !== null && images.length > 0 && (
        <ProductGalleryModal
          key={`${id}-gallery-${galleryInitialIndex}-${images.length}`}
          images={images}
          title={title}
          initialIndex={galleryInitialIndex}
          onClose={() => setGalleryInitialIndex(null)}
        />
      )}
    </article>
  )
}

type ProductImageSliderProps = {
  images: string[]
  title: string
  emptyLabel?: string
  onImageClick?: (index: number) => void
}

function ProductImageSlider({
  images,
  title,
  emptyLabel = 'Product Images',
  onImageClick,
}: ProductImageSliderProps) {
  const [activeImage, setActiveImage] = useState(0)
  const hasMultipleImages = images.length > 1
  const safeActiveImage = images.length > 0 ? activeImage % images.length : 0
  const arrowClassName =
    'absolute top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-brand-700 opacity-0 shadow-soft backdrop-blur transition-all duration-300 hover:bg-white hover:text-brand-800 focus:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300 group-hover:opacity-100'

  useEffect(() => {
    if (!hasMultipleImages) return undefined
    const interval = window.setInterval(() => {
      setActiveImage((current) => (current + 1) % images.length)
    }, 2000)
    return () => window.clearInterval(interval)
  }, [hasMultipleImages, images.length])

  const goToPrevious = () => {
    if (!hasMultipleImages) return
    setActiveImage((current) => (current - 1 + images.length) % images.length)
  }

  const goToNext = () => {
    if (!hasMultipleImages) return
    setActiveImage((current) => (current + 1) % images.length)
  }

  return (
    <div
      className="relative h-[300px] overflow-hidden bg-gradient-to-br from-[#2a1e2c] via-[#241a25] to-[#15101a] sm:h-[320px] xl:h-[280px]"
    >
      <div
        className="flex h-full transition-transform duration-700 ease-out"
        style={{ transform: `translateX(-${safeActiveImage * 100}%)` }}
      >
        {images.length > 0 ? (
          images.map((src, index) => (
            <button
              key={`${title}-${src}-${index}`}
              type="button"
              aria-label={`Preview ${title} image ${index + 1}`}
              className="flex h-full w-full shrink-0 cursor-zoom-in items-center justify-center overflow-hidden bg-gradient-to-br from-[#201915] via-[#15101a] to-[#09070a] p-3"
              onClick={() => onImageClick?.(index)}
            >
              <img
                src={src}
                alt={`${title} view ${index + 1}`}
                className="max-h-full max-w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                loading="lazy"
              />
            </button>
          ))
        ) : (
          <div className="flex h-full w-full shrink-0 items-center justify-center px-6 text-center">
            <span className="font-display text-[11px] font-semibold tracking-widest text-amber-100/80">
              {emptyLabel}
            </span>
          </div>
        )}
      </div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-white/5 opacity-80" />

      {hasMultipleImages && (
        <>
          <button
            type="button"
            aria-label={`Show previous image for ${title}`}
            onClick={goToPrevious}
            className={`${arrowClassName} left-3`}
          >
            <Icon name="arrowRight" className="h-4 w-4 rotate-180" />
          </button>
          <button
            type="button"
            aria-label={`Show next image for ${title}`}
            onClick={goToNext}
            className={`${arrowClassName} right-3`}
          >
            <Icon name="arrowRight" className="h-4 w-4" />
          </button>

          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
            {images.map((src, index) => (
              <button
                key={`${title}-dot-${src}-${index}`}
                type="button"
                aria-label={`Show image ${index + 1} for ${title}`}
                aria-current={safeActiveImage === index}
                onClick={() => setActiveImage(index)}
                className={[
                  'h-1.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300',
                  safeActiveImage === index ? 'w-5 bg-cream-50' : 'w-1.5 bg-cream-50/55 hover:bg-cream-50',
                ].join(' ')}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
