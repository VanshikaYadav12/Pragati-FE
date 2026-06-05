import {
  useEffect,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from 'react'
import { cx } from '../../lib/cx'

type RevealOwnProps<E extends ElementType> = {
  as?: E
  children: ReactNode
  className?: string
  /** Delay before the reveal animation runs, in ms. Useful for staggering. */
  delay?: number
  /**
   * Distance in px the element travels in on reveal.
   * Defaults to 18 (defined by the `.reveal` CSS class). Pass `0` to
   * fade in without translation; pass a larger number for a bigger
   * lift. This is the single source of truth — it overrides the
   * `--reveal-offset` CSS variable both in the hidden and visible states.
   */
  offset?: number
  /** Intersection threshold (0–1). */
  threshold?: number
  /** If true, the element re-hides when it leaves the viewport. */
  repeat?: boolean
  style?: CSSProperties
}

export type RevealProps<E extends ElementType = 'div'> = RevealOwnProps<E> &
  Omit<ComponentPropsWithoutRef<E>, keyof RevealOwnProps<E>>

/**
 * Lightweight scroll-triggered reveal wrapper.
 *
 * Uses IntersectionObserver and CSS transitions defined in index.css
 * (`.reveal` + `[data-visible="true"]`). Honors `prefers-reduced-motion`
 * via the global CSS override.
 *
 * Pass `as="form"` (or any element type) and the remaining props are
 * forwarded to that element.
 */
export default function Reveal<E extends ElementType = 'div'>({
  as,
  children,
  className = '',
  delay = 0,
  offset,
  threshold = 0.15,
  repeat = false,
  style,
  ...rest
}: RevealProps<E>) {
  const Tag = (as ?? 'div') as ElementType
  const ref = useRef<HTMLElement | null>(null)
  // When IntersectionObserver isn't available (SSR, very old browsers,
  // or jsdom test environments), start visible so content is always shown.
  const [visible, setVisible] = useState(
    () => typeof IntersectionObserver === 'undefined',
  )

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true)
            if (!repeat) observer.unobserve(entry.target)
          } else if (repeat) {
            setVisible(false)
          }
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [repeat, threshold])

  const mergedStyle: CSSProperties = {
    transitionDelay: delay ? `${delay}ms` : undefined,
    // Override the CSS variable rather than `transform` so that the
    // visible-state rule (`transform: translate3d(0, 0, 0)`) still wins
    // and we don't get stuck mid-travel.
    ...(offset !== undefined
      ? ({ ['--reveal-offset' as string]: `${offset}px` } as CSSProperties)
      : null),
    ...style,
  }

  return (
    <Tag
      ref={ref}
      className={cx('reveal', className)}
      data-visible={visible || undefined}
      style={mergedStyle}
      {...rest}
    >
      {children}
    </Tag>
  )
}
