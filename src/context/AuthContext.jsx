import { createContext, useContext, useEffect, useState } from 'react'
import * as authService from '../services/authService'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  // True until Firebase has checked whether someone is already logged in.
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    return authService.watchUser((currentUser) => {
      setUser(currentUser)
      setIsLoading(false)
    })
  }, [])

  const value = {
    user,
    isLoading,
    // Firebase reports a new account before its name is saved,
    // so the finished user is set here once registration is complete.
    register: async (details) => setUser(await authService.registerWithEmail(details)),
    login: authService.loginWithEmail,
    loginWithGoogle: authService.loginWithGoogle,
    sendResetLink: authService.sendResetLink,
    logout: authService.logout,
  }

  return <AuthContext value={value}>{children}</AuthContext>
}

export function useAuth() {
  return useContext(AuthContext)
}
