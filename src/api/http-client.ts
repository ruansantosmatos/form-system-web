import { BASE_URL } from './config'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { ApiRequestOptions } from '../types/api'
import { ApiRequestError, forwardSetCookies, getTokens, refreshTokens } from '../utils'

export async function httpClient<T>({ path, options }: ApiRequestOptions): Promise<T | Error> {
  const cookieStore = await cookies()

  const { headers: customHeaders, ...restOptions } = options || {}

  const { access_token } = await getTokens()

  const defaultHeaders: Record<string, string> = {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    ...customHeaders,
  }

  const optionsRequest: RequestInit = {
    credentials: 'include',
    headers: defaultHeaders,
    ...restOptions,
  }

  if (access_token) defaultHeaders['Authorization'] = `Bearer ${access_token}`

  let response = await fetch(`${BASE_URL}${path}`, optionsRequest)

  if (response.status === 401) {
    const refresh = await refreshTokens(optionsRequest)

    if (!refresh?.access_token) redirect('/login')

    const headers = { ...defaultHeaders, Authorization: `Bearer ${refresh.access_token}` }

    const optionsRequestWithAuth: RequestInit = { ...optionsRequest, headers }

    cookieStore.set('access_token', refresh.access_token)

    cookieStore.set('refresh_token', refresh.refresh_token)

    response = await fetch(`${BASE_URL}${path}`, optionsRequestWithAuth)
  }

  if (!response.ok) throw new ApiRequestError({ message: 'Erro inesperado.', statusCode: response.status })

  forwardSetCookies(response, cookieStore)

  if (response.status === 204) return undefined as T

  const data = await response.json()

  return data as T
}
