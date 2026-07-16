import { ApiRequestError } from './api-request-error'
import type { ActionResult } from '../types/api'

export function handleApiError(
  error: unknown,
  messages: Record<number, string>,
  fallback: string,
): ActionResult<never> {
  const message = error instanceof ApiRequestError ? messages[error.status] : undefined
  return { success: false, message: message ?? fallback }
}
