'use server'
import { httpClient } from '../http-client'
import { ApiRequestError } from '@/src/utils'
import type { ApiCustomOptions, CreateSectionData, CreateSectionResponse } from '@/src/types'

export async function createSection(formId: number, data: CreateSectionData): Promise<CreateSectionResponse> {
  try {
    const path = `/forms/${formId}/sections`
    const body = JSON.stringify(data)
    const options: ApiCustomOptions = { method: 'POST', body }

    const response = await httpClient<CreateSectionResponse>({ path, options })
    return response as CreateSectionResponse
  } catch (error) {
    if (error instanceof ApiRequestError && error.status === 400) throw new Error('Dados inválidos.')
    if (error instanceof ApiRequestError && error.status === 404) throw new Error('Formulário não encontrado.')
    throw new Error('Falha ao criar seção.')
  }
}
