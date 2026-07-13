'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions, GetFormFieldsResponse } from '@/src/types'

export async function getFieldsByFormId(formId: number): Promise<ActionResult<GetFormFieldsResponse>> {
  try {
    const path = `/forms/${formId}/fields`
    const options: ApiCustomOptions = { method: 'GET' }

    const data = await httpClient<GetFormFieldsResponse>({ path, options })
    return { success: true, data: data ?? [] }
  } catch (error) {
    return handleApiError(error, { 404: 'Formulário não encontrado.' }, 'Falha ao buscar campos.')
  }
}
