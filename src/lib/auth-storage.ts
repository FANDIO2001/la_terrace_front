export interface AuthUser {
  id: number
  name: string
  email: string
  email_verified_at: string | null
  is_active: boolean
  role?: string
  phone?: string | null
  client_category?: string | null
  address?: string | null
}

const TOKEN_KEY = 'laterasse_token'
const USER_KEY = 'laterasse_user'

export function getStoredToken(): string | null {
  return localStorage.getItem(TOKEN_KEY)
}

export function getStoredUser(): AuthUser | null {
  const raw = localStorage.getItem(USER_KEY)
  if (!raw) return null

  try {
    return JSON.parse(raw) as AuthUser
  } catch {
    return null
  }
}

export function storeAuth(token: string, user: AuthUser): void {
  localStorage.setItem(TOKEN_KEY, token)
  localStorage.setItem(USER_KEY, JSON.stringify(user))
}

export function clearAuth(): void {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
}

export function getUserFirstName(name: string): string {
  return name.trim().split(/\s+/)[0] ?? name
}
