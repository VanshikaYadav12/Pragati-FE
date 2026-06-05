import { useCallback, useEffect, useState } from 'react'
import type { MouseEvent } from 'react'
import { createPortal } from 'react-dom'
import Icon from './ui/Icon'

type ProductGalleryModalProps = {
  images: string[]
  title: string
  initialIndex: number
  onClose: () => void
}

export default function ProductGalleryModal({
  images,
  title,
  initialIndex,
  onClose,
}: ProductGalleryModalProps) {
  const [isClosing, setIsClosing] = useState(false)
  const [activeIndex, setActiveIndex] = useState(initialIndex)
  const hasMultipleImages = images.length > 1
  const previewImage = images[activeIndex] ?? images[0]

  const requestClose = useCallback(() => {
    if (isClosing) return
    setIsClosing(true)
    window.setTimeout(onClose, 180)
  }, [isClosing, onClose])

  const goToPrevious = useCallback(() => {
    if (!hasMultipleImages) return
    setActiveIndex((current) => (current - 1 + images.length) % images.length)
  }, [hasMultipleImages, images.length])

  const goToNext = useCallback(() => {
    if (!hasMultipleImages) return
    setActiveIndex((current) => (current + 1) % images.length)
  }, [hasMultipleImages, images.length])

  const handleOverlayClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      requestClose()
    }
  }

  const stopModalClick = (event: MouseEvent<HTMLDivElement>) => {
    event.stopPropagation()
  }

  useEffect(() => {
    const originalOverflow = document.body.style.overflow
    const originalPaddingRight = document.body.style.paddingRight
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth

    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`
    }
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') requestClose()
      if (event.key === 'ArrowLeft') goToPrevious()
      if (event.key === 'ArrowRight') goToNext()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = originalOverflow
      document.body.style.paddingRight = originalPaddingRight
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [goToNext, goToPrevious, requestClose])

  if (!previewImage) return null

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${title} image preview`}
      className={[
        'fixed inset-0 z-[9999] flex min-h-dvh w-screen items-center justify-center bg-black/70 px-4 py-6 backdrop-blur-sm transition-opacity duration-200 sm:px-6',
        isClosing ? 'opacity-0' : 'opacity-100 animate-fade-in',
      ].join(' ')}
      onClick={handleOverlayClick}
    >
      <div
        className={[
          'relative max-h-[90vh] max-w-[90vw] transition-all duration-200',
          isClosing ? 'scale-[0.98] opacity-0' : 'scale-100 opacity-100 animate-scale-in',
        ].join(' ')}
        onClick={stopModalClick}
      >
        <button
          type="button"
          aria-label="Close image preview"
          onClick={requestClose}
          className="absolute right-2 top-2 z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-black/70 text-cream-50 shadow-card backdrop-blur transition-colors hover:bg-black/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300"
        >
          <Icon name="close" className="h-5 w-5" />
        </button>

        <img
          src={previewImage}
          alt={`${title} preview`}
          className="block max-h-[90vh] max-w-full rounded-xl object-contain shadow-2xl ring-1 ring-white/15"
        />

        {hasMultipleImages && (
          <>
            <button
              type="button"
              aria-label={`Show previous image for ${title}`}
              onClick={goToPrevious}
              className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-black/60 text-cream-50 shadow-card backdrop-blur transition-colors hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300"
            >
              <Icon name="arrowRight" className="h-5 w-5 rotate-180" />
            </button>
            <button
              type="button"
              aria-label={`Show next image for ${title}`}
              onClick={goToNext}
              className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-black/60 text-cream-50 shadow-card backdrop-blur transition-colors hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300"
            >
              <Icon name="arrowRight" className="h-5 w-5" />
            </button>

            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
              {images.map((src, index) => (
                <button
                  key={`${title}-preview-dot-${src}-${index}`}
                  type="button"
                  aria-label={`Show preview image ${index + 1} for ${title}`}
                  aria-current={activeIndex === index}
                  onClick={() => setActiveIndex(index)}
                  className={[
                    'h-1.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300',
                    activeIndex === index ? 'w-5 bg-cream-50' : 'w-1.5 bg-cream-50/55 hover:bg-cream-50',
                  ].join(' ')}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>,
    document.body,
  )
}
