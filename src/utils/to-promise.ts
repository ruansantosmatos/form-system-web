import type { ActionResult } from '../types/api'

export async function toPromise<T>(promise: Promise<ActionResult<T>>): Promise<T> {
  const result = await promise
  if (result.success) return result.data
  throw new Error(result.message)
}
