import { apiClient } from './client'

/** GET /api/categorias -> CategoriaDto[] */
export function getCategorias(signal) {
  return apiClient.get('/categorias', { signal }).then((r) => r.data)
}
