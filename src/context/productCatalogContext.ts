import { createContext } from 'react'
import type { Product } from '../data/products'

export type ProductCatalogContextValue = {
  products: Product[]
  addProductImages: (productId: string, files: FileList | File[]) => void
}

export const ProductCatalogContext =
  createContext<ProductCatalogContextValue | null>(null)
