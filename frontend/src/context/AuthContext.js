import { createContext, useContext } from 'react'

export const AuthContext = createContext(null)

/** Acceso al estado de sesión de la admin. */
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth debe usarse dentro de AuthProvider')
  }
  return ctx
}
