import { useCallback, useSyncExternalStore } from 'react'

/**
 * Lee y observa una media query (p. ej. prefers-reduced-motion o breakpoints).
 * Usa useSyncExternalStore: el patrón idiomático para suscribirse a un store
 * externo sin setState en efectos.
 */
export function useMediaQuery(query) {
  const subscribe = useCallback(
    (onChange) => {
      const mql = window.matchMedia(query)
      mql.addEventListener('change', onChange)
      return () => mql.removeEventListener('change', onChange)
    },
    [query],
  )

  const getSnapshot = () => window.matchMedia(query).matches
  const getServerSnapshot = () => false

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
