import axios from 'axios'

import { getToken } from '../lib/authToken'

/**
 * Cliente axios único. La base sale de VITE_API_URL (en dev "/api" via proxy de
 * Vite). El interceptor de petición adjunta el JWT de la admin si existe (los
 * endpoints públicos lo ignoran); el de respuesta normaliza los errores.
 */
export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? '/api',
  timeout: 12000,
  headers: { Accept: 'application/json' },
})

apiClient.interceptors.request.use((config) => {
  const token = getToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

apiClient.interceptors.response.use(
  (response) => response,
  (error) =>
    Promise.reject({
      status: error.response?.status ?? 0,
      message:
        error.response?.data?.message ?? 'No se pudo cargar. Inténtalo de nuevo.',
      canceled: axios.isCancel(error),
    }),
)
