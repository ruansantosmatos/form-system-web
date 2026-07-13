'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions, CreatePublicationData, CreatePublicationResponse } from '@/src/types'

const errors: Record<number, string> = {
  400: 'Dados inválidos.',
  404: 'Formulário não encontrado.',
  409: 'Formulário já publicado.',
}

export async function createPublication(
  formId: number,
  data: CreatePublicationData = {},
): Promise<ActionResult<CreatePublicationResponse>> {
  try {
    const path = `/forms/${formId}/publication`
    const body = JSON.stringify(data)
    const options: ApiCustomOptions = { method: 'POST', body }

    const responseData = await httpClient<CreatePublicationResponse>({ path, options })
    return { success: true, data: responseData }
  } catch (error) {
    return handleApiError(error, errors, 'Falha ao publicar formulário.')
  }
}
