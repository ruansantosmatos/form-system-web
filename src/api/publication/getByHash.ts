'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ApiCustomOptions, FormPublicResponse } from '@/src/types'

const errors: Record<number, string> = {
  404: 'Formulário não encontrado.',
  410: 'Este formulário não está mais disponível.',
}

export async function getPublicationByHash(hash: string): Promise<FormPublicResponse> {
  try {
    const path = `/forms/publication/${hash}`
    const options: ApiCustomOptions = { method: 'GET' }

    const response = await httpClient<FormPublicResponse>({ path, options })
    return response as FormPublicResponse
  } catch (error) {
    handleApiError(error, errors, 'Falha ao buscar formulário.')
  }
}
