'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { GetMySubmissionResponse } from '@/src/types'

const errors: Record<number, string> = {
  404: 'Nenhuma resposta encontrada para este formulário.',
}

export async function getMySubmission(formId: number): Promise<GetMySubmissionResponse> {
  try {
    const response = await httpClient<GetMySubmissionResponse>({
      path: `/forms/${formId}/submissions/me`,
      options: { method: 'GET' },
    })
    return response as GetMySubmissionResponse
  } catch (error) {
    handleApiError(error, errors, 'Falha ao buscar sua resposta.')
  }
}
