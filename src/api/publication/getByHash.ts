'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions, FormPublicResponse } from '@/src/types'

const errors: Record<number, string> = {
  404: 'Formulário não encontrado.',
  410: 'Este formulário não está mais disponível.',
}

export async function getPublicationByHash(hash: string): Promise<ActionResult<FormPublicResponse>> {
  try {
    const path = `/forms/publication/${hash}`
    const options: ApiCustomOptions = { method: 'GET' }

    const data = await httpClient<FormPublicResponse>({ path, options })
    return { success: true, data }
  } catch (error) {
    return handleApiError(error, errors, 'Falha ao buscar formulário.')
  }
}
