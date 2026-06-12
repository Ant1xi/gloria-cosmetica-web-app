import { useEffect, useState } from 'react'

import { getCategorias } from '../api/categorias'

// Caché a nivel de módulo: las categorías cambian poco, no refetch en cada montaje.
let cache = null

/** Carga las categorías activas una vez. Devuelve { categorias, loading, error }. */
export function useCategorias() {
  const [categorias, setCategorias] = useState(cache ?? [])
  const [loading, setLoading] = useState(cache === null)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (cache !== null) return
    const controller = new AbortController()
    setLoading(true)
    getCategorias(controller.signal)
      .then((data) => {
        cache = data
        setCategorias(data)
        setError(null)
      })
      .catch((err) => {
        if (!err.canceled) setError(err)
      })
      .finally(() => setLoading(false))
    return () => controller.abort()
  }, [])

  return { categorias, loading, error }
}
