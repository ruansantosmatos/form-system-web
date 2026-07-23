export type ApiCustomOptions = Omit<RequestInit, 'headers'> & { headers?: Record<string, string> }

export type ActionResult<T> = { success: true; data: T } | { success: false; message: string; statusCode?: number }

export type ApiRequestOptions = {
  path: string
  options?: ApiCustomOptions
}

export type GetSessionInfoResponse = {
  access_token: string | null
  refresh_token: string | null
  session_id: number | null
}

export type ApiErrorBody = {
  message: string
  statusCode: number
  error?: string
}

export type RefreshTokenBody = {
  session_id: number
  refresh_token: string
}

export type RefreshTokenResponse = {
  access_token: string
  refresh_token: string
  session_id: number
}

export type SessionUser = {
  id: number
  name: string
  email: string
}

export type SessionInfo = {
  session_id: number
  user: SessionUser
}
