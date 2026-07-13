'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions, GetAllSubmissionsParams, SubmissionListResult } from '@/src/types'

const errors: Record<number, string> = {
  403: 'Você não tem permissão para listar as submissões deste formulário.',
  404: 'Formulário não encontrado.',
}

export async function getAllSubmissions(
  formId: number,
  params: GetAllSubmissionsParams = {},
): Promise<ActionResult<SubmissionListResult>> {
  try {
    const filteredParams = Object.entries(params).filter(([_, value]) => value !== undefined)
    const mappedParams = filteredParams.map(([key, value]) => [key, String(value)])

    const searchParams = new URLSearchParams(mappedParams)
    const query = searchParams.toString()

    const path = `/forms/${formId}/submissions${query ? `?${query}` : ''}`
    const options: ApiCustomOptions = { method: 'GET' }

    const data = await httpClient<SubmissionListResult>({ path, options })
    return { success: true, data }
  } catch (error) {
    return handleApiError(error, errors, 'Falha ao buscar submissões.')
  }
}
