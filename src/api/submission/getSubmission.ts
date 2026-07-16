'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, SubmissionDetailResult } from '@/src/types'

const errors: Record<number, string> = {
  403: 'Você não tem permissão para acessar esta submissão.',
  404: 'Submissão não encontrada.',
}

export async function getSubmission(
  formId: number,
  submissionId: number,
): Promise<ActionResult<SubmissionDetailResult>> {
  try {
    const data = await httpClient<SubmissionDetailResult>({
      path: `/forms/${formId}/submissions/${submissionId}`,
      options: { method: 'GET' },
    })
    return { success: true, data }
  } catch (error) {
    return handleApiError(error, errors, 'Falha ao buscar submissão.')
  }
}
