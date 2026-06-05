import { useEffect, useRef, useState } from 'react'
import type { ChangeEvent, KeyboardEvent } from 'react'
import type { ProductVariant } from '../../data/products'
import { cx } from '../../lib/cx'

type VariantStyle = {
  bg: string
  glow: string
  badgeBg: string
  aspect: string
}

const VARIANTS: Record<ProductVariant, VariantStyle> = {
  hero: {
    bg: 'from-[#2a1e2c] via-[#241a25] to-[#15101a]',
    glow: 'from-amber-200/80 via-amber-100/60 to-transparent',
    badgeBg: 'from-amber-50 via-amber-100 to-amber-200/80',
    aspect: 'aspect-[4/3]',
  },
  warm: {
    bg: 'from-[#3a2a1d] via-[#2b1f15] to-[#1a120c]',
    glow: 'from-amber-100/70 via-amber-200/40 to-transparent',
    badgeBg: 'from-amber-50 via-amber-100 to-amber-200',
    aspect: 'aspect-[4/3]',
  },
  dim: {
    bg: 'from-[#2d251c] via-[#1f1812] to-[#120d09]',
    glow: 'from-amber-200/60 via-amber-100/30 to-transparent',
    badgeBg: 'from-stone-100 via-amber-50 to-stone-200',
    aspect: 'aspect-[4/3]',
  },
}

type LedBadgeMockupProps = {
  variant?: ProductVariant
  label?: string
  className?: string
  image?: string | null
  onImageChange?: (file: File) => void
  isClickable?: boolean
}

export default function LedBadgeMockup({
  variant = 'hero',
  label,
  className = '',
  image = null,
  onImageChange,
  isClickable = false,
}: LedBadgeMockupProps) {
  const v = VARIANTS[variant]
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const displayImage = uploadedImage ?? image

  useEffect(() => {
    return () => {
      if (uploadedImage?.startsWith('blob:')) {
        URL.revokeObjectURL(uploadedImage)
      }
    }
  }, [uploadedImage])

  const handleCardClick = () => {
    if (isClickable && fileInputRef.current) {
      fileInputRef.current.click()
    }
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!isClickable) return
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      fileInputRef.current?.click()
    }
  }

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (uploadedImage?.startsWith('blob:')) {
        URL.revokeObjectURL(uploadedImage)
      }
      setUploadedImage(URL.createObjectURL(file))
      onImageChange?.(file)
    }
    // Reset input so selecting the same file again works
    e.target.value = ''
  }

  return (
    <div
      // The `group/badge` named group is used so children can react to hover
      // on this wrapper without conflicting with any parent `.group` (e.g.
      // ProductCard wraps this in its own `.group`). If you add another
      // hover effect here, prefer extending `group/badge` over plain `group`.
      className={cx(
        'group/badge relative overflow-hidden rounded-2xl bg-gradient-to-br shadow-card transition-transform duration-500 ease-out hover:-translate-y-1',
        v.bg,
        v.aspect,
        className,
        isClickable && 'cursor-pointer',
      )}
    >
      <div className="absolute inset-x-6 top-4 flex justify-between text-[10px] text-amber-100/40">
        <span>•</span>
        <span>•</span>
        <span>•</span>
        <span>•</span>
        <span>•</span>
      </div>

      {/* Pulsing back-glow */}
      <div
        className={cx(
          'absolute -top-10 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full blur-2xl bg-gradient-to-b animate-pulse-glow',
          v.glow,
        )}
      />

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative">
          <div
            className={cx(
              isClickable
                ? 'relative h-[min(320px,calc(100vw-3rem))] w-[min(320px,calc(100vw-3rem))] overflow-hidden rounded-[32px] bg-gradient-to-b shadow-2xl ring-1 ring-amber-100/40 cursor-pointer transition-all duration-300 hover:scale-[1.02] sm:h-[320px] sm:w-[320px]'
                : 'relative h-24 w-44 overflow-hidden rounded-md bg-gradient-to-b ring-1 ring-amber-100/40 transition-transform duration-500 ease-out group-hover/badge:scale-[1.04]',
              v.badgeBg,
            )}
            style={{
              boxShadow:
                '0 0 60px 18px rgba(255, 214, 153, 0.45), 0 0 120px 30px rgba(255, 196, 121, 0.25), inset 0 1px 0 rgba(255,255,255,0.6)',
            }}
            onClick={handleCardClick}
            onKeyDown={handleKeyDown}
            role={isClickable ? 'button' : undefined}
            tabIndex={isClickable ? 0 : undefined}
            aria-label={isClickable ? 'Upload badge image' : undefined}
          >
            {displayImage ? (
              <img
                src={displayImage}
                alt="Uploaded badge preview"
                className="absolute inset-0 h-full w-full object-contain p-5 transition duration-500 ease-out group-hover/badge:scale-[1.03] xs:p-6 sm:p-0"
              />
            ) : isClickable ? (
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-display text-[11px] font-semibold tracking-[0.35em] text-[#6d5c4a]">
                  {label}
                </span>
              </div>
            ) : (
              <>
                <div className="absolute inset-2 rounded-sm bg-gradient-to-b from-white/60 to-transparent" />

                {/* Sheen sweep on hover */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-md">
                  <div className="absolute -inset-y-2 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/60 to-transparent opacity-0 transition-all duration-700 ease-out group-hover/badge:left-[140%] group-hover/badge:opacity-100" />
                </div>

                {label && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-display text-[11px] font-semibold tracking-widest text-brand-800/70">
                      {label}
                    </span>
                  </div>
                )}
              </>
            )}

            {isClickable && (
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onClick={(e) => e.stopPropagation()}
                onChange={handleImageUpload}
                className="hidden"
                aria-label="Upload image"
              />
            )}
          </div>

          <div
            // Offset half a cycle so the bottom shadow breathes against
            // the back-glow rather than in lockstep with it.
            className="absolute -bottom-3 left-1/2 h-3 w-32 -translate-x-1/2 rounded-full bg-amber-300/40 blur-md animate-pulse-glow"
            style={{ animationDelay: '2s' }}
          />
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent" />

    </div>
  )
}
