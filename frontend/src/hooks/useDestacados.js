import { useCallback, useEffect, useState } from 'react'

import { getProductos } from '../api/productos'

/**
 * Productos destacados para el carrusel. Petición propia (más vendidos) filtrada
 * a `destacado`, independiente de la barra de filtros del catálogo.
 */
export function useDestacados() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError(null)
    getProductos({ orden: 'mas_vendidos', size: 12 }, controller.signal)
      .then((page) => {
        setProducts((page.content ?? []).filter((p) => p.destacado))
        setLoading(false)
      })
      .catch((err) => {
        if (err.canceled) return
        setError(err)
        setLoading(false)
      })
    return () => controller.abort()
  }, [reloadKey])

  const refetch = useCallback(() => setReloadKey((k) => k + 1), [])
  return { products, loading, error, refetch }
}
