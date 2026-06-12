import { Route, Routes } from 'react-router-dom'

import AdminLayout from './components/admin/AdminLayout'
import RequireAuth from './components/admin/RequireAuth'
import Layout from './components/layout/Layout'
import CatalogPage from './pages/CatalogPage'
import NotFound from './pages/NotFound'
import ProductDetailPage from './pages/ProductDetailPage'
import AdminLoginPage from './pages/admin/AdminLoginPage'
import AdminProductFormPage from './pages/admin/AdminProductFormPage'
import AdminProductsPage from './pages/admin/AdminProductsPage'
import FavoritesPage from './pages/placeholders/FavoritesPage'

/**
 * Rutas. El catálogo público comparte Layout (mármol/cabecera/pie). El área
 * /admin tiene su propio marco (AdminLayout) y queda protegida por RequireAuth;
 * /admin/login es público.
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

      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route
        path="/admin"
        element={
          <RequireAuth>
            <AdminLayout />
          </RequireAuth>
        }
      >
        <Route index element={<AdminProductsPage />} />
        <Route path="productos/nuevo" element={<AdminProductFormPage />} />
        <Route path="productos/:id" element={<AdminProductFormPage />} />
      </Route>
    </Routes>
  )
}
