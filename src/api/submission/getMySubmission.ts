'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, GetMySubmissionResponse } from '@/src/types'

const errors: Record<number, string> = {
  404: 'Nenhuma resposta encontrada para este formulário.',
}

export async function getMySubmission(formId: number): Promise<ActionResult<GetMySubmissionResponse>> {
  try {
    const data = await httpClient<GetMySubmissionResponse>({
      path: `/forms/${formId}/submissions/me`,
      options: { method: 'GET' },
    })
    return { success: true, data }
  } catch (error) {
    return handleApiError(error, errors, 'Falha ao buscar sua resposta.')
  }
}
