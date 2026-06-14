import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { apiGet, apiPost, setAuthTokenGetter } from '../lib/api'
import {
  clearAuth,
  getStoredToken,
  getStoredUser,
  storeAuth,
  type AuthUser,
} from '../lib/auth-storage'

interface LoginResponse {
  access_token: string
  token_type: string
  user: AuthUser
}

interface RegisterResponse {
  message: string
  email: string
  is_active: boolean
}

interface MessageResponse {
  message: string
}

interface AuthContextValue {
  user: AuthUser | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (name: string, email: string, password: string, passwordConfirmation: string) => Promise<RegisterResponse>
  logout: () => Promise<void>
  resendVerification: (email: string) => Promise<string>
  refreshUser: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => getStoredUser())
  const [token, setToken] = useState<string | null>(() => getStoredToken())
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setAuthTokenGetter(() => token)
  }, [token])

  const refreshUser = useCallback(async () => {
    if (!token) return

    try {
      const currentUser = await apiGet<AuthUser>('/user', true)
      setUser(currentUser)
      storeAuth(token, currentUser)
    } catch {
      clearAuth()
      setToken(null)
      setUser(null)
    }
  }, [token])

  useEffect(() => {
    let cancelled = false

    async function bootstrap() {
      if (!token) {
        if (!cancelled) setIsLoading(false)
        return
      }

      try {
        const currentUser = await apiGet<AuthUser>('/user', true)
        if (!cancelled) {
          setUser(currentUser)
          storeAuth(token, currentUser)
        }
      } catch {
        if (!cancelled) {
          clearAuth()
          setToken(null)
          setUser(null)
        }
      } finally {
        if (!cancelled) setIsLoading(false)
      }
    }

    bootstrap()

    return () => {
      cancelled = true
    }
  }, [token])

  const login = useCallback(async (email: string, password: string) => {
    const data = await apiPost<LoginResponse>('/login', { email, password })
    storeAuth(data.access_token, data.user)
    setToken(data.access_token)
    setUser(data.user)
  }, [])

  const register = useCallback(
    async (name: string, email: string, password: string, passwordConfirmation: string) => {
      return apiPost<RegisterResponse>('/register', {
        name,
        email,
        password,
        password_confirmation: passwordConfirmation,
      })
    },
    [],
  )

  const logout = useCallback(async () => {
    try {
      if (token) {
        await apiPost<MessageResponse>('/logout', {}, true)
      }
    } catch {
      // Token peut déjà être invalide côté serveur
    } finally {
      clearAuth()
      setToken(null)
      setUser(null)
    }
  }, [token])

  const resendVerification = useCallback(async (email: string) => {
    const data = await apiPost<MessageResponse>('/email/verification-notification', { email })
    return data.message
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token,
      isAuthenticated: !!user && !!token,
      isLoading,
      login,
      register,
      logout,
      resendVerification,
      refreshUser,
    }),
    [user, token, isLoading, login, register, logout, resendVerification, refreshUser],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth doit être utilisé dans un AuthProvider')
  }
  return context
}
