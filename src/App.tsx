import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import PageTransition from './components/PageTransition'
import ScrollToHash from './components/ScrollToHash'
import ProductCatalogProvider from './context/ProductCatalogProvider'
import Home from './pages/Home'
import Catalog from './pages/Catalog'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <BrowserRouter>
      <ProductCatalogProvider key="national-flag-cloudinary-v2">
        <ScrollToHash />
        <div className="w-full min-h-screen bg-cream-50 text-ink-700">
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-ink-900 focus:px-3 focus:py-2 focus:text-sm focus:text-cream-50"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main" className="w-full">
            <PageTransition>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/catalog" element={<Catalog />} />
                <Route path="/products" element={<Navigate to="/catalog" replace />} />
                <Route path="/contact" element={<Navigate to="/#contact-us" replace />} />
                <Route path="/about" element={<Navigate to="/" replace />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </PageTransition>
          </main>
          <Footer />
        </div>
      </ProductCatalogProvider>
    </BrowserRouter>
  )
}
