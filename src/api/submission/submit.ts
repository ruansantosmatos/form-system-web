'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions, SubmitFormData } from '@/src/types'

const errors: Record<number, string> = {
  400: 'Respostas inválidas.',
  403: 'Formulário não está disponível para respostas.',
  404: 'Formulário não encontrado.',
  409: 'Você já enviou uma resposta para este formulário.',
  422: 'O formulário está fora do período de coleta.',
}

export async function submitForm(formId: number, data: SubmitFormData): Promise<ActionResult<void>> {
  try {
    const path = `/forms/${formId}/submissions`
    const body = JSON.stringify(data)

    const options: ApiCustomOptions = { method: 'POST', body }
    await httpClient<void>({ path, options })
    return { success: true, data: undefined }
  } catch (error) {
    return handleApiError(error, errors, 'Falha ao enviar respostas.')
  }
}
