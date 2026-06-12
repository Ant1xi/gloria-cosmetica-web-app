// Almacén del JWT de la admin en localStorage (área /admin, no público).
const KEY = 'gloria_admin_token'

export function getToken() {
  return localStorage.getItem(KEY)
}

export function setToken(token) {
  localStorage.setItem(KEY, token)
}

export function clearToken() {
  localStorage.removeItem(KEY)
}
