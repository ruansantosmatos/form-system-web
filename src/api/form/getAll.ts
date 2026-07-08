'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ApiCustomOptions, GetAllFormsParams, GetAllFormsResponse } from '@/src/types'

export async function getAllForms(params: GetAllFormsParams = { status: 'all' }): Promise<GetAllFormsResponse> {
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
    handleApiError(error, { 403: 'Sem permissão para listar formulários.' }, 'Falha ao buscar formulários.')
  }
}
