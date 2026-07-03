'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ApiCustomOptions, CreateFieldOptionData, CreateFieldOptionResponse } from '@/src/types'

const errors: Record<number, string> = {
  400: 'Dados inválidos.',
  404: 'Campo não encontrado.',
}

export async function createFieldOption(
  formId: number,
  sectionId: number,
  fieldId: number,
  data: CreateFieldOptionData,
): Promise<CreateFieldOptionResponse> {
  try {
    const path = `/forms/${formId}/sections/${sectionId}/fields/${fieldId}/options`
    const body = JSON.stringify(data)
    const options: ApiCustomOptions = { method: 'POST', body }

    const response = await httpClient<CreateFieldOptionResponse>({ path, options })
    return response as CreateFieldOptionResponse
  } catch (error) {
    handleApiError(error, errors, 'Falha ao criar opção.')
  }
}
