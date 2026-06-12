import { apiClient } from './client'

// Quita parámetros vacíos para mantener la URL limpia.
function clean(params) {
  return Object.fromEntries(
    Object.entries(params).filter(
      ([, v]) => v !== '' && v !== null && v !== undefined,
    ),
  )
}

/** GET /api/productos -> página { content, page, size, totalElements, totalPages, first, last } */
export function getProductos(params, signal) {
  return apiClient
    .get('/productos', { params: clean(params), signal })
    .then((r) => r.data)
}

/** GET /api/productos/{id} -> ProductoDetalleDto */
export function getProducto(id, signal) {
  return apiClient.get(`/productos/${id}`, { signal }).then((r) => r.data)
}
