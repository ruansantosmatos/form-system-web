'use server'
import { httpClient } from '../http-client'
import { ApiRequestError } from '@/src/utils'
import type { ApiCustomOptions, CreatePublicationData, CreatePublicationResponse } from '@/src/types'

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
    if (error instanceof ApiRequestError && error.status === 400) throw new Error('Dados inválidos.')
    if (error instanceof ApiRequestError && error.status === 404) throw new Error('Formulário não encontrado.')
    if (error instanceof ApiRequestError && error.status === 409) throw new Error('Formulário já publicado.')
    throw new Error('Falha ao publicar formulário.')
  }
}
