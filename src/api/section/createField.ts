'use server'
import { httpClient } from '../http-client'
import { ApiRequestError } from '@/src/utils'
import type { ApiCustomOptions, CreateFieldData, CreateFieldResponse } from '@/src/types'

export async function createField(
  formId: number,
  sectionId: number,
  data: CreateFieldData,
): Promise<CreateFieldResponse> {
  try {
    const path = `/forms/${formId}/sections/${sectionId}/fields`
    const body = JSON.stringify(data)
    const options: ApiCustomOptions = { method: 'POST', body }

    const response = await httpClient<CreateFieldResponse>({ path, options })
    return response as CreateFieldResponse
  } catch (error) {
    if (error instanceof ApiRequestError && error.status === 400) throw new Error('Dados inválidos.')
    if (error instanceof ApiRequestError && error.status === 404) throw new Error('Seção não encontrada.')
    throw new Error('Falha ao criar campo.')
  }
}
