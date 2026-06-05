import { useContext } from 'react'
import { ProductCatalogContext } from './productCatalogContext'

export default function useProductCatalog() {
  const context = useContext(ProductCatalogContext)
  if (!context) {
    throw new Error('useProductCatalog must be used inside ProductCatalogProvider')
  }
  return context
}
