'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, AiModelConfigResult, ApiCustomOptions, UpdateModelConfigData } from '@/src/types'

const errors: Record<number, string> = {
  400: 'Dados inválidos.',
  404: 'Configuração do modelo não encontrada.',
}

export async function updateModelConfig(
  modelId: number,
  data: UpdateModelConfigData,
): Promise<ActionResult<AiModelConfigResult>> {
  try {
    const path = `/ai/models/${modelId}/config`
    const body = JSON.stringify(data)

    const options: ApiCustomOptions = { method: 'PATCH', body }
    const responseData = await httpClient<AiModelConfigResult>({ path, options })
    return { success: true, data: responseData }
  } catch (error) {
    return handleApiError(error, errors, 'Falha ao salvar a configuração do modelo.')
  }
}
