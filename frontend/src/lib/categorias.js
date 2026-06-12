import { PERFUMES_SLUG } from './constants'

/**
 * Aplana el árbol de categorías (raíces con children) a una lista plana para
 * selects, marcando el nivel y si es una categoría de perfumes (para el género).
 */
export function flattenCategorias(roots) {
  const out = []
  for (const root of roots ?? []) {
    out.push({
      id: root.id,
      nombre: root.nombre,
      slug: root.slug,
      depth: 0,
      esPerfume: root.slug === PERFUMES_SLUG,
    })
    for (const child of root.children ?? []) {
      out.push({
        id: child.id,
        nombre: child.nombre,
        slug: child.slug,
        depth: 1,
        esPerfume: false,
      })
    }
  }
  return out
}
