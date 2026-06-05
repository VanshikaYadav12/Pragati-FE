import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import type { ReactNode } from 'react'
import { PRODUCTS, type Product } from '../data/products'
import { ProductCatalogContext } from './productCatalogContext'

export default function ProductCatalogProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(() =>
    PRODUCTS.map((product) => ({
      ...product,
      images: [...product.images],
    })),
  )
  const uploadedUrls = useRef<string[]>([])

  useEffect(() => {
    const urls = uploadedUrls.current
    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url))
    }
  }, [])

  const addProductImages = useCallback((productId: string, files: FileList | File[]) => {
    const nextImages = Array.from(files)
      .filter((file) => file.type.startsWith('image/'))
      .map((file) => {
        const url = URL.createObjectURL(file)
        uploadedUrls.current.push(url)
        return url
      })

    if (nextImages.length === 0) return

    setProducts((currentProducts) =>
      currentProducts.map((product) =>
        product.id === productId
          ? { ...product, images: [...product.images, ...nextImages] }
          : product,
      ),
    )
  }, [])

  const value = useMemo(
    () => ({ products, addProductImages }),
    [addProductImages, products],
  )

  return (
    <ProductCatalogContext.Provider value={value}>
      {children}
    </ProductCatalogContext.Provider>
  )
}
