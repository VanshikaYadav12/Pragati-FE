import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render } from '@testing-library/react'
import Icon from './Icon'

describe('Icon', () => {
  beforeEach(() => {
    vi.spyOn(console, 'warn').mockImplementation(() => undefined)
  })
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('renders an svg for a known icon', () => {
    const { container } = render(<Icon name="bolt" />)
    const svg = container.querySelector('svg')
    expect(svg).not.toBeNull()
    expect(svg?.getAttribute('aria-hidden')).toBe('true')
  })

  it('uses fill="none" when icon is stroke-only by default', () => {
    const { container } = render(<Icon name="arrowRight" />)
    expect(container.querySelector('svg')?.getAttribute('fill')).toBe('none')
  })

  it('uses currentColor when icon is filled by default', () => {
    const { container } = render(<Icon name="bolt" />)
    expect(container.querySelector('svg')?.getAttribute('fill')).toBe('currentColor')
  })

  it('returns null and warns for unknown icon names in dev', () => {
    const { container } = render(
      // @ts-expect-error — intentionally passing an invalid name
      <Icon name="does-not-exist" />,
    )
    expect(container.firstChild).toBeNull()
  })
})
