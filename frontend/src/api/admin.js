import { apiClient } from './client'

// Quita parámetros vacíos para mantener la URL limpia.
function clean(params) {
  return Object.fromEntries(
    Object.entries(params).filter(([, v]) => v !== '' && v !== null && v !== undefined),
  )
}

/** GET /api/admin/productos -> página (incluye precio + inactivos) */
export function getAdminProductos(params, signal) {
  return apiClient
    .get('/admin/productos', { params: clean(params), signal })
    .then((r) => r.data)
}

/** GET /api/admin/productos/{id} */
export function getAdminProducto(id, signal) {
  return apiClient.get(`/admin/productos/${id}`, { signal }).then((r) => r.data)
}

/** POST /api/admin/productos */
export function crearProducto(body) {
  return apiClient.post('/admin/productos', body).then((r) => r.data)
}

/** PUT /api/admin/productos/{id} */
export function actualizarProducto(id, body) {
  return apiClient.put(`/admin/productos/${id}`, body).then((r) => r.data)
}

/** PATCH /api/admin/productos/{id}/estado */
export function cambiarEstado(id, activo) {
  return apiClient.patch(`/admin/productos/${id}/estado`, { activo }).then((r) => r.data)
}

/** DELETE /api/admin/productos/{id} */
export function eliminarProducto(id) {
  return apiClient.delete(`/admin/productos/${id}`).then((r) => r.data)
}

/** POST /api/admin/uploads (multipart) -> { url } */
export function subirImagen(file) {
  const form = new FormData()
  form.append('file', file)
  return apiClient
    .post('/admin/uploads', form, { headers: { 'Content-Type': 'multipart/form-data' } })
    .then((r) => r.data)
}
