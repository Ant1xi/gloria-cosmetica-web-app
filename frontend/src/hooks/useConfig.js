import { useEffect, useState } from 'react'

import { getConfig } from '../api/config'

// Caché a nivel de módulo: la config se pide una vez.
let cache = null

/** Config pública (p. ej. whatsappNumber). Devuelve {} hasta que carga. */
export function useConfig() {
  const [config, setConfig] = useState(cache)

  useEffect(() => {
    if (cache) return
    const controller = new AbortController()
    getConfig(controller.signal)
      .then((data) => {
        cache = data
        setConfig(data)
      })
      .catch(() => {})
    return () => controller.abort()
  }, [])

  return config ?? {}
}
