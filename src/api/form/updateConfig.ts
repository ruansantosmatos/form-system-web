'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ApiCustomOptions, FormConfig, UpdateFormConfigData } from '@/src/types'

const errors: Record<number, string> = {
  400: 'Dados inválidos.',
  404: 'Configuração não encontrada.',
}

export async function updateFormConfig(formId: number, data: UpdateFormConfigData): Promise<FormConfig> {
  try {
    const path = `/forms/${formId}/config`
    const body = JSON.stringify(data)
    const options: ApiCustomOptions = { method: 'PATCH', body }

    const response = await httpClient<FormConfig>({ path, options })
    return response as FormConfig
  } catch (error) {
    handleApiError(error, errors, 'Falha ao salvar configurações.')
  }
}
