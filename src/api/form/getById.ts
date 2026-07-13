'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions, GetFormByIdResponse } from '@/src/types'

const errors: Record<number, string> = {
  403: 'Sem permissão para acessar este formulário.',
  404: 'Formulário não encontrado.',
}

export async function getFormById(id: number): Promise<ActionResult<GetFormByIdResponse>> {
  try {
    const path = `/forms/${id}`
    const options: ApiCustomOptions = { method: 'GET' }

    const data = await httpClient<GetFormByIdResponse>({ path, options })
    return { success: true, data }
  } catch (error) {
    return handleApiError(error, errors, 'Falha ao buscar formulário.')
  }
}
