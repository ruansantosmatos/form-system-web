import { notFound } from 'next/navigation'
import type { ActionResult } from '../types/api'

export function unwrapAllOrNotFound<T extends readonly unknown[]>(
  results: readonly [...{ [K in keyof T]: ActionResult<T[K]> }],
): T {
  if (results.some(result => !result.success)) notFound()
  return results.map(result => (result as { data: unknown }).data) as unknown as T
}
