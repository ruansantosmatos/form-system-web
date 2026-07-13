'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ApiCustomOptions, SubmissionExportResult } from '@/src/types'

const errors: Record<number, string> = {
  403: 'Você não tem permissão para exportar as submissões deste formulário.',
  404: 'Formulário não encontrado.',
}

export async function exportSubmissions(formId: number): Promise<SubmissionExportResult> {
  try {
    const path = `/forms/${formId}/submissions/export`
    const options: ApiCustomOptions = { method: 'POST' }

    const response = await httpClient<SubmissionExportResult>({ path, options })
    return response as SubmissionExportResult
  } catch (error) {
    handleApiError(error, errors, 'Falha ao exportar submissões.')
  }
}
