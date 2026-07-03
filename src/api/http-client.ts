import { BASE_URL } from './config'
import { cookies } from 'next/headers'
import { ApiRequestOptions } from '../types/api'
import { ApiRequestError, forwardSetCookies, getSessionInfo, refreshTokens } from '../utils'

export async function httpClient<T>({ path, options }: ApiRequestOptions): Promise<T | Error> {
  const cookieStore = await cookies()

  const { headers: customHeaders, ...restOptions } = options || {}

  const { access_token } = await getSessionInfo()

  const defaultHeaders: Record<string, string> = {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    ...customHeaders,
  }

  if (access_token) defaultHeaders['Authorization'] = `Bearer ${access_token}`

  const optionsRequest: RequestInit = {
    credentials: 'include',
    headers: defaultHeaders,
    ...restOptions,
  }

  let response = await fetch(`${BASE_URL}${path}`, optionsRequest)

  if (response.status === 401) {
    const refreshed = await refreshTokens()

    if (!refreshed) throw new ApiRequestError({ message: 'Sessão expirada.', statusCode: 401 })

    forwardSetCookies(refreshed.response, cookieStore)

    defaultHeaders['Authorization'] = `Bearer ${refreshed.data.access_token}`

    response = await fetch(`${BASE_URL}${path}`, optionsRequest)
  }

  if (!response.ok) throw new ApiRequestError({ message: 'Erro inesperado.', statusCode: response.status })

  forwardSetCookies(response, cookieStore)

  if (response.status === 204) return undefined as T

  const text = await response.text()
  if (!text) return undefined as T

  return JSON.parse(text) as T
}
