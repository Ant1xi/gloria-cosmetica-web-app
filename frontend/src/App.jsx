import { Route, Routes } from 'react-router-dom'

import Layout from './components/layout/Layout'
import CatalogPage from './pages/CatalogPage'
import NotFound from './pages/NotFound'
import ProductDetailPage from './pages/ProductDetailPage'
import AdminPage from './pages/placeholders/AdminPage'
import FavoritesPage from './pages/placeholders/FavoritesPage'

/**
 * Rutas. El catálogo y las zonas públicas comparten Layout (cabecera/pie/fondo).
 * /admin queda FUERA del Layout: tendrá su propio marco cuando se implemente.
 */
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<CatalogPage />} />
        <Route path="producto/:id" element={<ProductDetailPage />} />
        <Route path="favoritos" element={<FavoritesPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route path="admin/*" element={<AdminPage />} />
    </Routes>
  )
}
