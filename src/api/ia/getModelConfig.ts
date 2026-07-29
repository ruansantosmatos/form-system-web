'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, AiModelConfigResult, ApiCustomOptions } from '@/src/types'

export async function getModelConfig(modelId: number): Promise<ActionResult<AiModelConfigResult>> {
  try {
    const path = `/ai/models/${modelId}/config`
    const options: ApiCustomOptions = { method: 'GET' }

    const data = await httpClient<AiModelConfigResult>({ path, options })
    return { success: true, data }
  } catch (error) {
    return handleApiError(
      error,
      { 404: 'Configuração do modelo não encontrada.' },
      'Falha ao carregar a configuração do modelo.',
    )
  }
}
