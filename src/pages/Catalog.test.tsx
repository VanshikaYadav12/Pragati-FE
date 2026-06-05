import { describe, it, expect } from 'vitest'
import { renderWithProviders, screen, within } from '../test/test-utils'
import userEvent from '@testing-library/user-event'
import Catalog from './Catalog'
import { PRODUCTS } from '../data/products'

describe('Catalog', () => {
  it('lists every product by default', () => {
    renderWithProviders(<Catalog />, { initialEntries: ['/catalog'] })
    expect(
      screen.getByText(new RegExp(`Showing ${PRODUCTS.length}`, 'i')),
    ).toBeInTheDocument()
  })

  it('filters products when a category chip is selected', async () => {
    renderWithProviders(<Catalog />, { initialEntries: ['/catalog'] })
    const group = screen.getByRole('group', { name: /filter products/i })
    await userEvent.click(within(group).getByRole('button', { name: /^events$/i }))
    const expected = PRODUCTS.filter((p) => p.category === 'Events').length
    expect(
      screen.getByText(new RegExp(`Showing ${expected}`, 'i')),
    ).toBeInTheDocument()
  })
})
