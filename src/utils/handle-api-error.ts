import { ApiRequestError } from './api-request-error'

export function handleApiError(error: unknown, messages: Record<number, string>, fallback: string): never {
  const message = error instanceof ApiRequestError ? messages[error.status] : undefined
  throw new Error(message ?? fallback)
}
