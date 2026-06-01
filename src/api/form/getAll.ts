'use server'
import { httpClient } from '../http-client'
import { ApiRequestError } from '@/src/utils'
import type { ApiCustomOptions, GetAllFormsParams, GetAllFormsResponse } from '@/src/types'

export async function getAllForms(params: GetAllFormsParams = {}): Promise<GetAllFormsResponse> {
  try {
    const filteredParams = Object.entries(params).filter(([_, value]) => value !== undefined)
    const mappedParams = filteredParams.map(([key, value]) => [key, String(value)])

    const searchParams = new URLSearchParams(mappedParams)
    const query = searchParams.toString()

    const path = `/forms${query ? `?${query}` : ''}`
    const options: ApiCustomOptions = { method: 'GET' }

    const response = await httpClient<GetAllFormsResponse>({ path, options })
    return response as GetAllFormsResponse
  } catch (error) {
    if (error instanceof ApiRequestError && error.status === 403)
      throw new Error('Sem permissão para listar formulários.')
    throw new Error('Falha ao buscar formulários.')
  }
}
