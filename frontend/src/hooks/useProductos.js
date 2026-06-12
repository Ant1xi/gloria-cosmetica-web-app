import { useCallback, useEffect, useState } from 'react'

import { getProductos } from '../api/productos'
import { useDebouncedValue } from './useDebouncedValue'

/**
 * Carga el listado paginado/filtrado según `filters` (API pública, sin precio).
 * Solo la búsqueda `q` se debouncea; el resto aplica al instante. Cada cambio
 * aborta la petición en vuelo para evitar carreras.
 *
 * Devuelve los campos de la página + { loading, error, isEmpty, refetch }.
 */
export function useProductos(filters) {
  const debouncedQ = useDebouncedValue(filters.q, 350)
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

  const { categoria, genero, feromonas, disponibilidad, orden, page, size } = filters

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError(null)
    getProductos(
      {
        categoria,
        genero,
        feromonas: feromonas ? true : undefined, // solo se filtra cuando es true
        disponibilidad,
        q: debouncedQ,
        orden,
        page,
        size,
      },
      controller.signal,
    )
      .then((pageData) => {
        setData(pageData)
        setLoading(false)
      })
      .catch((err) => {
        if (err.canceled) return
        setError(err)
        setLoading(false)
      })
    return () => controller.abort()
  }, [categoria, genero, feromonas, disponibilidad, debouncedQ, orden, page, size, reloadKey])

  const refetch = useCallback(() => setReloadKey((k) => k + 1), [])

  const products = data?.content ?? []
  return {
    products,
    page: data?.page ?? 0,
    size: data?.size ?? size,
    totalElements: data?.totalElements ?? 0,
    totalPages: data?.totalPages ?? 0,
    first: data?.first ?? true,
    last: data?.last ?? true,
    loading,
    error,
    isEmpty: !loading && !error && products.length === 0,
    refetch,
  }
}
