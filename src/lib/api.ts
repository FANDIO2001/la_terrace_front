const API_URL = import.meta.env.VITE_API_URL ?? 'http://127.0.0.1:8000/api'

type ApiError = {
  status: number
  data: {
    message?: string
    errors?: Record<string, string[]>
  }
}

let authTokenGetter: (() => string | null) | null = null

export function setAuthTokenGetter(getter: () => string | null): void {
  authTokenGetter = getter
}

function buildHeaders(withAuth: boolean): HeadersInit {
  const headers: Record<string, string> = {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  }

  if (withAuth && authTokenGetter) {
    const token = authTokenGetter()
    if (token) {
      headers.Authorization = `Bearer ${token}`
    }
  }

  return headers
}

async function parseResponse<T>(response: Response): Promise<T> {
  const data = await response.json()

  if (!response.ok) {
    throw { status: response.status, data } satisfies ApiError
  }

  return data as T
}

export async function apiGet<T>(path: string, withAuth = false): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    method: 'GET',
    headers: buildHeaders(withAuth),
  })

  return parseResponse<T>(response)
}

export async function apiPost<T>(
  path: string,
  body: Record<string, unknown> = {},
  withAuth = false,
): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    method: 'POST',
    headers: buildHeaders(withAuth),
    body: JSON.stringify(body),
  })

  return parseResponse<T>(response)
}

export async function apiPatch<T>(
  path: string,
  body: Record<string, unknown> = {},
  withAuth = false,
): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    method: 'PATCH',
    headers: buildHeaders(withAuth),
    body: JSON.stringify(body),
  })

  return parseResponse<T>(response)
}

export async function apiPut<T>(
  path: string,
  body: Record<string, unknown> = {},
  withAuth = false,
): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    method: 'PUT',
    headers: buildHeaders(withAuth),
    body: JSON.stringify(body),
  })

  return parseResponse<T>(response)
}

export function getFieldError(error: unknown, field: string): string | undefined {
  if (!error || typeof error !== 'object' || !('data' in error)) {
    return undefined
  }

  const apiError = error as ApiError
  return apiError.data.errors?.[field]?.[0]
}

export function getGeneralError(error: unknown): string | undefined {
  if (!error || typeof error !== 'object' || !('data' in error)) {
    return undefined
  }

  const apiError = error as ApiError
  return apiError.data.message
}
