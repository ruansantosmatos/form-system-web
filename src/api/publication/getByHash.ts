'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ApiCustomOptions, GetPublicationByHashResponse } from '@/src/types'

const errors: Record<number, string> = {
  404: 'Formulário não encontrada.',
  410: 'Este formulário não está mais disponível.',
}

export async function getPublicationByHash(hash: string): Promise<GetPublicationByHashResponse> {
  try {
    const path = `/forms/publication/${hash}`
    const options: ApiCustomOptions = { method: 'GET' }

    const response = await httpClient<GetPublicationByHashResponse>({ path, options })
    return response as GetPublicationByHashResponse
  } catch (error) {
    handleApiError(error, errors, 'Falha ao buscar formulário.')
  }
}
