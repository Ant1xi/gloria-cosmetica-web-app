import { apiClient } from './client'

/** GET /api/config -> { whatsappNumber } */
export function getConfig(signal) {
  return apiClient.get('/config', { signal }).then((r) => r.data)
}
