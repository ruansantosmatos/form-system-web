import { ApiRequestError } from './api-request-error'
import type { ActionResult } from '../types/api'

export function handleApiError(
  error: unknown,
  messages: Record<number, string>,
  fallback: string,
): ActionResult<never> {
  const statusCode = error instanceof ApiRequestError ? error.status : undefined
  const message = statusCode !== undefined ? messages[statusCode] : undefined
  return { success: false, message: message ?? fallback, statusCode }
}
