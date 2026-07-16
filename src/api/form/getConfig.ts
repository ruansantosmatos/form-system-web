'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions, FormConfig } from '@/src/types'

export async function getFormConfig(formId: number): Promise<ActionResult<FormConfig>> {
  try {
    const path = `/forms/${formId}/config`
    const options: ApiCustomOptions = { method: 'GET' }

    const data = await httpClient<FormConfig>({ path, options })
    return { success: true, data }
  } catch (error) {
    return handleApiError(error, { 404: 'Configuração não encontrada.' }, 'Falha ao buscar configurações.')
  }
}
