import { BASE_URL } from '../api/config'
import { getTokens } from './get-tokens'
import { RefreshTokenBody, RefreshTokenResponse } from '../types/api'

export async function refreshTokens(optionsRequest: RequestInit): Promise<RefreshTokenResponse | null> {
  const { refresh_token, id_session } = await getTokens()

  if (!refresh_token || !id_session) return null

  const body: RefreshTokenBody = { refresh_token, id_session }

  const options: RequestInit = {
    ...optionsRequest,
    method: 'POST',
    body: JSON.stringify(body),
  }

  const response = await fetch(`${BASE_URL}/auth/refresh`, options)

  if (!response.ok) return null

  const data: RefreshTokenResponse = (await response.json()) as RefreshTokenResponse

  return data
}
