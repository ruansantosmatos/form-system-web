'use server'
import { httpClient } from '../http-client'
import { ApiRequestError } from '@/src/utils'
import type { ApiCustomOptions, GetFormFieldsResponse } from '@/src/types'

export async function getFieldsByFormId(formId: number): Promise<GetFormFieldsResponse> {
  try {
    const path = `/forms/${formId}/fields`
    const options: ApiCustomOptions = { method: 'GET' }

    const response = await httpClient<GetFormFieldsResponse>({ path, options })
    return (response as GetFormFieldsResponse) ?? []
  } catch (error) {
    if (error instanceof ApiRequestError && error.status === 404) throw new Error('Formulário não encontrado.')
    throw new Error('Falha ao buscar campos.')
  }
}
