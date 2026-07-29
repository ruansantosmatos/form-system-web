'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, AiMessageResult, ApiCustomOptions } from '@/src/types'

export async function deactivateModel(): Promise<ActionResult<AiMessageResult>> {
  try {
    const path = '/ai/models/active'
    const options: ApiCustomOptions = { method: 'DELETE' }

    const data = await httpClient<AiMessageResult>({ path, options })
    return { success: true, data }
  } catch (error) {
    return handleApiError(error, { 404: 'Nenhum modelo ativo encontrado.' }, 'Falha ao desativar o modelo.')
  }
}
