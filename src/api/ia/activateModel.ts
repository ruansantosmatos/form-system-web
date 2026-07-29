'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, AiModelConfigResult, ApiCustomOptions } from '@/src/types'

const errors: Record<number, string> = {
  400: 'Cadastre a chave de API do provedor antes de ativar este modelo.',
  404: 'Modelo não encontrado.',
}

export async function activateModel(modelId: number): Promise<ActionResult<AiModelConfigResult>> {
  try {
    const path = `/ai/models/${modelId}/activate`
    const options: ApiCustomOptions = { method: 'POST' }

    const data = await httpClient<AiModelConfigResult>({ path, options })
    return { success: true, data }
  } catch (error) {
    return handleApiError(error, errors, 'Falha ao ativar o modelo.')
  }
}
