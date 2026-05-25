export type ApiCustomOptions = Omit<RequestInit, 'headers'> & { headers?: Record<string, string> }

export type ApiRequestOptions = {
  path: string
  options?: ApiCustomOptions
}

export type Tokens = {
  access_token: string | null
  refresh_token: string | null
  id_session: string | null
}

export type ApiErrorBody = {
  message: string
  statusCode: number
  error?: string
}

export type RefreshTokenBody = {
  id_session: string
  refresh_token: string
}

export type RefreshTokenResponse = {
  access_token: string
  refresh_token: string
  id_session: string
}
