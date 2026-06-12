import { useCallback, useMemo, useState } from 'react'

import { login as apiLogin } from '../api/auth'
import { clearToken, getToken, setToken } from '../lib/authToken'
import { AuthContext } from './AuthContext'

/** Provee el estado de sesión de la admin (token en localStorage). */
export function AuthProvider({ children }) {
  const [token, setTokenState] = useState(() => getToken())

  const login = useCallback(async (email, password) => {
    const data = await apiLogin(email, password)
    setToken(data.token)
    setTokenState(data.token)
    return data
  }, [])

  const logout = useCallback(() => {
    clearToken()
    setTokenState(null)
  }, [])

  const value = useMemo(
    () => ({ token, isAuthenticated: Boolean(token), login, logout }),
    [token, login, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
