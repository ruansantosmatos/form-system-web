'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, AiActiveModelResult, ApiCustomOptions } from '@/src/types'

export async function getActiveModel(): Promise<ActionResult<AiActiveModelResult>> {
  try {
    const path = '/ai/models/active'
    const options: ApiCustomOptions = { method: 'GET' }

    const data = await httpClient<AiActiveModelResult>({ path, options })
    return { success: true, data }
  } catch (error) {
    return handleApiError(error, {}, 'Falha ao carregar o modelo ativo.')
  }
}
