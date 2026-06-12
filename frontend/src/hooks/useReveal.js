import { useEffect, useRef, useState } from 'react'

import { useMediaQuery } from './useMediaQuery'

/**
 * Animación de entrada por scroll. Devuelve { ref, isVisible }.
 * Con prefers-reduced-motion el contenido se muestra de inmediato (sin observer).
 * El único setState ocurre dentro del callback del observer (asíncrono).
 */
export function useReveal() {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    if (reducedMotion) return
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -10% 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [reducedMotion])

  return { ref, isVisible: reducedMotion || seen }
}
