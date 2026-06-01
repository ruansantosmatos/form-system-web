import { BASE_URL } from '../api/config'
import { getSessionInfo } from './get-session-info'
import { RefreshTokenBody, RefreshTokenResponse } from '../types/api'

export type RefreshTokensResult = {
  data: RefreshTokenResponse
  response: Response
}

export async function refreshTokens(): Promise<RefreshTokensResult | null> {
  const { refresh_token, session_id } = await getSessionInfo()

  if (!refresh_token || !session_id) return null

  const body: RefreshTokenBody = { refresh_token, session_id }

  const response = await fetch(`${BASE_URL}/auth/refresh`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })

  if (!response.ok) return null

  const data: RefreshTokenResponse = (await response.json()) as RefreshTokenResponse

  return { data, response }
}
