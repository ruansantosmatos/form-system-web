'use server'
import { httpClient } from '../http-client'
import { ApiRequestError } from '@/src/utils'
import type { ApiCustomOptions, GetPublicationResponse } from '@/src/types'

export async function getPublicationByFormId(formId: number): Promise<GetPublicationResponse | null> {
  try {
    const path = `/forms/${formId}/publication`
    const options: ApiCustomOptions = { method: 'GET' }

    const response = await httpClient<GetPublicationResponse>({ path, options })
    return (response as GetPublicationResponse) ?? null
  } catch (error) {
    if (error instanceof ApiRequestError && error.status === 404) return null
    throw new Error('Falha ao buscar publicação do formulário.')
  }
}
