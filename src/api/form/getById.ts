'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ApiCustomOptions, GetFormByIdResponse } from '@/src/types'

const errors: Record<number, string> = {
  403: 'Sem permissão para acessar este formulário.',
  404: 'Formulário não encontrado.',
}

export async function getFormById(id: number): Promise<GetFormByIdResponse> {
  try {
    const path = `/forms/${id}`
    const options: ApiCustomOptions = { method: 'GET' }

    const response = await httpClient<GetFormByIdResponse>({ path, options })
    return response as GetFormByIdResponse
  } catch (error) {
    handleApiError(error, errors, 'Falha ao buscar formulário.')
  }
}
