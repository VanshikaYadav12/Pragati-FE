import { afterEach, describe, expect, it, vi } from 'vitest'
import { act, render, screen } from '@testing-library/react'
import Reveal from './Reveal'

type IOCallback = (entries: Array<Partial<IntersectionObserverEntry>>) => void

/**
 * Install a minimal IntersectionObserver stub on `window` and capture the
 * latest callback so the test can simulate intersections.
 */
function installIntersectionObserver() {
  let lastCallback: IOCallback | null = null
  const observe = vi.fn()
  const unobserve = vi.fn()
  const disconnect = vi.fn()

  class MockObserver {
    constructor(cb: IOCallback) {
      lastCallback = cb
    }
    observe = observe
    unobserve = unobserve
    disconnect = disconnect
    takeRecords = () => []
    root = null
    rootMargin = ''
    thresholds: number[] = []
  }

  const original = window.IntersectionObserver
  ;(window as unknown as { IntersectionObserver: unknown }).IntersectionObserver =
    MockObserver

  return {
    observe,
    unobserve,
    disconnect,
    trigger: (isIntersecting: boolean) => {
      if (!lastCallback) throw new Error('IntersectionObserver was never constructed')
      lastCallback([
        {
          isIntersecting,
          target: observe.mock.calls[0]?.[0] as Element,
        },
      ])
    },
    restore: () => {
      if (original) {
        window.IntersectionObserver = original
      } else {
        delete (window as unknown as { IntersectionObserver?: unknown })
          .IntersectionObserver
      }
    },
  }
}

describe('Reveal', () => {
  afterEach(() => {
    // Always strip the stub so other tests get jsdom's default (undefined IO).
    delete (window as unknown as { IntersectionObserver?: unknown })
      .IntersectionObserver
  })

  it('renders content immediately when IntersectionObserver is unavailable', () => {
    // jsdom doesn't ship IntersectionObserver; make sure that path renders
    // visible content rather than leaving it stuck at opacity:0.
    expect(window.IntersectionObserver).toBeUndefined()
    render(<Reveal>fallback content</Reveal>)
    const node = screen.getByText('fallback content')
    expect(node).toHaveAttribute('data-visible', 'true')
  })

  it('starts hidden and becomes visible when intersecting', () => {
    const io = installIntersectionObserver()
    try {
      render(<Reveal>scrolled in</Reveal>)
      const node = screen.getByText('scrolled in')
      expect(node).not.toHaveAttribute('data-visible')
      expect(io.observe).toHaveBeenCalledTimes(1)

      act(() => {
        io.trigger(true)
      })
      expect(node).toHaveAttribute('data-visible', 'true')
      // Default (repeat=false) should stop observing once visible.
      expect(io.unobserve).toHaveBeenCalledTimes(1)
    } finally {
      io.restore()
    }
  })

  it('forwards arbitrary props (onSubmit) when polymorphic via `as`', () => {
    const onSubmit = vi.fn((e: React.FormEvent) => e.preventDefault())
    render(
      <Reveal as="form" onSubmit={onSubmit} aria-label="quote">
        <button type="submit">go</button>
      </Reveal>,
    )
    const form = screen.getByRole('form', { name: /quote/i })
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }))
    expect(onSubmit).toHaveBeenCalledTimes(1)
  })

  it('applies the offset prop as the --reveal-offset CSS variable', () => {
    render(<Reveal offset={40}>travel</Reveal>)
    const node = screen.getByText('travel')
    expect(node.style.getPropertyValue('--reveal-offset')).toBe('40px')
  })
})
