import { useCallback, useEffect, useState } from 'react'

import { getAdminProductos } from '../api/admin'
import { useDebouncedValue } from './useDebouncedValue'

/** Listado admin (incluye inactivos y precio). Abortable, con búsqueda debounced. */
export function useAdminProductos(filters) {
  const debouncedQ = useDebouncedValue(filters.q, 350)
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

  const { activo, disponibilidad, categoria, page, size } = filters

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError(null)
    getAdminProductos({ activo, disponibilidad, categoria, q: debouncedQ, page, size }, controller.signal)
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
  }, [activo, disponibilidad, categoria, debouncedQ, page, size, reloadKey])

  const refetch = useCallback(() => setReloadKey((k) => k + 1), [])
  return { data, loading, error, refetch }
}
