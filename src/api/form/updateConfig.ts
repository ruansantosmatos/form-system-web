'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions, FormConfig, UpdateFormConfigData } from '@/src/types'

const errors: Record<number, string> = {
  400: 'Dados inválidos.',
  404: 'Configuração não encontrada.',
}

export async function updateFormConfig(
  formId: number,
  data: UpdateFormConfigData,
): Promise<ActionResult<FormConfig>> {
  try {
    const path = `/forms/${formId}/config`
    const body = JSON.stringify(data)
    const options: ApiCustomOptions = { method: 'PATCH', body }

    const responseData = await httpClient<FormConfig>({ path, options })
    return { success: true, data: responseData }
  } catch (error) {
    return handleApiError(error, errors, 'Falha ao salvar configurações.')
  }
}
