import axios from 'axios'

/**
 * Cliente axios único. La base sale de VITE_API_URL (en dev "/api" via proxy de
 * Vite). El interceptor normaliza los errores a { status, message, canceled }
 * para que los hooks/estados los muestren igual.
 */
export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? '/api',
  timeout: 12000,
  headers: { Accept: 'application/json' },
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
