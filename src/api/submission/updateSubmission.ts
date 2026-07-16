'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions, SubmitFormData } from '@/src/types'

const errors: Record<number, string> = {
  400: 'Respostas inválidas.',
  403: 'Você não tem permissão para editar esta resposta.',
  404: 'Submissão não encontrada.',
  422: 'O formulário está fora do período de coleta.',
}

export async function updateSubmission(
  formId: number,
  submissionId: number,
  data: Pick<SubmitFormData, 'answers'>,
): Promise<ActionResult<void>> {
  try {
    const path = `/forms/${formId}/submissions/${submissionId}`
    const body = JSON.stringify(data)

    const options: ApiCustomOptions = { method: 'PATCH', body }
    await httpClient<void>({ path, options })
    return { success: true, data: undefined }
  } catch (error) {
    return handleApiError(error, errors, 'Falha ao atualizar resposta.')
  }
}
