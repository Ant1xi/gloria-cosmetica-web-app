import { apiClient } from './client'

/** POST /api/auth/login -> { token, expiresInMinutes } */
export function login(email, password) {
  return apiClient.post('/auth/login', { email, password }).then((r) => r.data)
}
