import { createContext, useState } from 'react'
import { useLogin } from '../Hooks/useLogin'
import { decodeToken, client as axiosClient } from '../Services/AuthService'

export const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => {
    const stored = localStorage.getItem('authToken')
    if (stored) {
      axiosClient.defaults.headers.common.Authorization = `Bearer ${stored}`
      return stored
    }
    return null
  })

  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('authToken')
    if (stored) {
      const data = decodeToken(stored)
      return { email: data.email, ...data }
    }
    return null
  })

  const { mutateAsync: loginMutation, isPending: loginLoading, isError: loginError } = useLogin()

  const login = async (email, password) => {
    const newToken = await loginMutation({ email, password })
    localStorage.setItem('authToken', newToken)
    axiosClient.defaults.headers.common.Authorization = `Bearer ${newToken}`
    setToken(newToken)
    const data = decodeToken(newToken)
    setUser({ email, ...data })
    return data
  }

  const logout = () => {
    localStorage.removeItem('authToken')
    delete axiosClient.defaults.headers.common.Authorization
    setToken(null)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, token, login, logout, loginLoading, loginError }}>
      {children}
    </AuthContext.Provider>
  )
}