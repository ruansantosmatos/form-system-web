'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ApiCustomOptions, FormConfig } from '@/src/types'

export async function getFormConfig(formId: number): Promise<FormConfig> {
  try {
    const path = `/forms/${formId}/config`
    const options: ApiCustomOptions = { method: 'GET' }

    const response = await httpClient<FormConfig>({ path, options })
    return response as FormConfig
  } catch (error) {
    handleApiError(error, { 404: 'Configuração não encontrada.' }, 'Falha ao buscar configurações.')
  }
}
