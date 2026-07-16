import { notFound } from 'next/navigation'
import type { ActionResult } from '../types/api'

export function unwrapOrNotFound<T>(result: ActionResult<T>): T {
  if (result.success) return result.data
  notFound()
}
