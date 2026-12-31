import { createContext, useState, useEffect } from 'react'
import * as authApi from '../services/api/auth.api.js'

export const AuthContext = createContext({
  user: null,
  isAuthenticated: false,
  loading: true,
  login: async () => {},
  register: async () => {},
  logout: async () => {},
  resetPassword: async () => {},
})

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let isMounted = true
    authApi
      .getCurrentUserApi()
      .then((currentUser) => {
        if (isMounted) {
          if (currentUser) {
            setUser(currentUser)
            setIsAuthenticated(true)
          } else {
            setUser(null)
            setIsAuthenticated(false)
          }
        }
      })
      .catch(() => {
        if (isMounted) {
          setUser(null)
          setIsAuthenticated(false)
        }
      })
      .finally(() => {
        if (isMounted) setLoading(false)
      })

    return () => {
      isMounted = false
    }
  }, [])

  const login = async ({ email, password }) => {
    const res = await authApi.loginApi({ email, password })
    setUser(res.user)
    setIsAuthenticated(true)
    return res
  }

  const register = async ({ name, email, password }) => {
    return await authApi.registerApi({ name, email, password })
  }

  const logout = async () => {
    await authApi.logoutApi()
    setUser(null)
    setIsAuthenticated(false)
  }

  const resetPassword = async (email, password) => {
    return await authApi.resetPasswordApi(email, password)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        loading,
        login,
        register,
        logout,
        resetPassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
