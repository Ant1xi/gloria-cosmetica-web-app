import { useCallback, useRef, useState } from 'react'

import { useMediaQuery } from './useMediaQuery'

// Tarjetas visibles según el ancho (misma regla que el diseño).
function computePerView(width) {
  if (width >= 1100) return 4
  if (width >= 820) return 3
  if (width >= 560) return 2
  return 1
}

/**
 * Lógica del carrusel: calcula perView por ancho del viewport, controla el
 * índice y el desplazamiento. Cada "slot" ocupa exactamente 100/perView% (el
 * hueco se hace con padding), así translateX es exacto. Respeta
 * prefers-reduced-motion desactivando la transición.
 *
 * Se usa un callback ref + ResizeObserver para medir en cuanto el contenedor se
 * monta (puede aparecer después del estado de carga) y ante cualquier resize.
 */
export function useCarousel(itemCount) {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const [perView, setPerView] = useState(1)
  const [index, setIndex] = useState(0)
  const observerRef = useRef(null)

  const viewportRef = useCallback((node) => {
    observerRef.current?.disconnect()
    observerRef.current = null
    if (!node) return
    const measure = () => setPerView(computePerView(node.getBoundingClientRect().width))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(node)
    observerRef.current = ro
  }, [])

  const maxIndex = Math.max(0, itemCount - perView)

  // Los handlers parten del índice ya acotado a maxIndex, así que un perView
  // mayor (menos páginas) se corrige solo, sin efecto de sincronización.
  const next = useCallback(
    () => setIndex((i) => Math.min(Math.min(i, maxIndex) + 1, maxIndex)),
    [maxIndex],
  )
  const prev = useCallback(
    () => setIndex((i) => Math.max(Math.min(i, maxIndex) - 1, 0)),
    [maxIndex],
  )
  const goTo = useCallback(
    (i) => setIndex(Math.max(0, Math.min(i, maxIndex))),
    [maxIndex],
  )

  const clamped = Math.min(index, maxIndex)
  const trackStyle = {
    transform: `translateX(-${clamped * (100 / perView)}%)`,
    transition: reducedMotion ? 'none' : undefined,
  }

  return {
    viewportRef,
    index: clamped,
    perView,
    maxIndex,
    next,
    prev,
    goTo,
    trackStyle,
    cardBasis: `${100 / perView}%`,
  }
}
