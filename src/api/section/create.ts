'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions, CreateSectionData, CreateSectionResponse } from '@/src/types'

const errors: Record<number, string> = {
  400: 'Dados inválidos.',
  404: 'Formulário não encontrado.',
}

export async function createSection(
  formId: number,
  data: CreateSectionData,
): Promise<ActionResult<CreateSectionResponse>> {
  try {
    const path = `/forms/${formId}/sections`
    const body = JSON.stringify(data)
    const options: ApiCustomOptions = { method: 'POST', body }

    const responseData = await httpClient<CreateSectionResponse>({ path, options })
    return { success: true, data: responseData }
  } catch (error) {
    return handleApiError(error, errors, 'Falha ao criar seção.')
  }
}
