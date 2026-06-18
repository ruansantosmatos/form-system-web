'use server'
import { httpClient } from '../http-client'
import { ApiRequestError } from '@/src/utils'
import type { ApiCustomOptions, GetFormByIdResponse } from '@/src/types'

export async function getFormById(id: number): Promise<GetFormByIdResponse> {
  try {
    const path = `/forms/${id}`
    const options: ApiCustomOptions = { method: 'GET' }

    const response = await httpClient<GetFormByIdResponse>({ path, options })
    return response as GetFormByIdResponse
  } catch (error) {
    if (error instanceof ApiRequestError && error.status === 403)
      throw new Error('Sem permissão para acessar este formulário.')
    if (error instanceof ApiRequestError && error.status === 404) throw new Error('Formulário não encontrado.')
    throw new Error('Falha ao buscar formulário.')
  }
}
