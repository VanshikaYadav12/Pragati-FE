import { describe, it, expect } from 'vitest'
import { cx } from './cx'

describe('cx', () => {
  it('joins truthy class names with spaces', () => {
    expect(cx('a', 'b', 'c')).toBe('a b c')
  })

  it('skips falsy values', () => {
    expect(cx('a', false, null, undefined, '', 'b')).toBe('a b')
  })

  it('returns an empty string when given nothing useful', () => {
    expect(cx(false, null, undefined, '')).toBe('')
  })
})
