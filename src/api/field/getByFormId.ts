'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ApiCustomOptions, GetFormFieldsResponse } from '@/src/types'

export async function getFieldsByFormId(formId: number): Promise<GetFormFieldsResponse> {
  try {
    const path = `/forms/${formId}/fields`
    const options: ApiCustomOptions = { method: 'GET' }

    const response = await httpClient<GetFormFieldsResponse>({ path, options })
    return (response as GetFormFieldsResponse) ?? []
  } catch (error) {
    handleApiError(error, { 404: 'Formulário não encontrado.' }, 'Falha ao buscar campos.')
  }
}
