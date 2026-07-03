'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ApiCustomOptions, CreatePublicationData, CreatePublicationResponse } from '@/src/types'

const errors: Record<number, string> = {
  400: 'Dados inválidos.',
  404: 'Formulário não encontrado.',
  409: 'Formulário já publicado.',
}

export async function createPublication(
  formId: number,
  data: CreatePublicationData = {},
): Promise<CreatePublicationResponse> {
  try {
    const path = `/forms/${formId}/publication`
    const body = JSON.stringify(data)
    const options: ApiCustomOptions = { method: 'POST', body }

    const response = await httpClient<CreatePublicationResponse>({ path, options })
    return response as CreatePublicationResponse
  } catch (error) {
    handleApiError(error, errors, 'Falha ao publicar formulário.')
  }
}
