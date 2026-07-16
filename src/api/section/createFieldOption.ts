'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions, CreateFieldOptionData, CreateFieldOptionResponse } from '@/src/types'

const errors: Record<number, string> = {
  400: 'Dados inválidos.',
  404: 'Campo não encontrado.',
}

export async function createFieldOption(
  formId: number,
  sectionId: number,
  fieldId: number,
  data: CreateFieldOptionData,
): Promise<ActionResult<CreateFieldOptionResponse>> {
  try {
    const path = `/forms/${formId}/sections/${sectionId}/fields/${fieldId}/options`
    const body = JSON.stringify(data)
    const options: ApiCustomOptions = { method: 'POST', body }

    const responseData = await httpClient<CreateFieldOptionResponse>({ path, options })
    return { success: true, data: responseData }
  } catch (error) {
    return handleApiError(error, errors, 'Falha ao criar opção.')
  }
}
