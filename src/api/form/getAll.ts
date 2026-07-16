'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions, GetAllFormsParams, GetAllFormsResponse } from '@/src/types'

export async function getAllForms(
  params: GetAllFormsParams = { status: 'all' },
): Promise<ActionResult<GetAllFormsResponse>> {
  try {
    const filteredParams = Object.entries(params).filter(([_, value]) => value !== undefined)
    const mappedParams = filteredParams.map(([key, value]) => [key, String(value)])

    const searchParams = new URLSearchParams(mappedParams)
    const query = searchParams.toString()

    const path = `/forms${query ? `?${query}` : ''}`
    const options: ApiCustomOptions = { method: 'GET' }

    const data = await httpClient<GetAllFormsResponse>({ path, options })
    return { success: true, data }
  } catch (error) {
    return handleApiError(error, { 403: 'Sem permissão para listar formulários.' }, 'Falha ao buscar formulários.')
  }
}
