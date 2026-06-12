import { useEffect, useState } from 'react'

/** Devuelve `value` con un retardo; útil para no disparar fetch en cada tecla. */
export function useDebouncedValue(value, delay = 350) {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(id)
  }, [value, delay])

  return debounced
}
