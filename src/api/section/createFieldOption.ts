'use server'
import { httpClient } from '../http-client'
import { ApiRequestError } from '@/src/utils'
import type { ApiCustomOptions, CreateFieldOptionData, CreateFieldOptionResponse } from '@/src/types'

export async function createFieldOption(
  formId: number,
  sectionId: number,
  fieldId: number,
  data: CreateFieldOptionData,
): Promise<CreateFieldOptionResponse> {
  try {
    const path = `/forms/${formId}/sections/${sectionId}/fields/${fieldId}/options`
    const body = JSON.stringify(data)
    const options: ApiCustomOptions = { method: 'POST', body }

    const response = await httpClient<CreateFieldOptionResponse>({ path, options })
    return response as CreateFieldOptionResponse
  } catch (error) {
    if (error instanceof ApiRequestError && error.status === 400) throw new Error('Dados inválidos.')
    if (error instanceof ApiRequestError && error.status === 404) throw new Error('Campo não encontrado.')
    throw new Error('Falha ao criar opção.')
  }
}
