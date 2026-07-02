'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ApiCustomOptions, UpdateFieldOptionData } from '@/src/types'

const errors: Record<number, string> = {
  400: 'Dados inválidos.',
  404: 'Opção não encontrada.',
}

export async function updateFieldOption(
  formId: number,
  sectionId: number,
  fieldId: number,
  optionId: number,
  data: UpdateFieldOptionData,
): Promise<void> {
  try {
    const path = `/forms/${formId}/sections/${sectionId}/fields/${fieldId}/options/${optionId}`
    const body = JSON.stringify(data)

    const options: ApiCustomOptions = { method: 'PATCH', body }
    await httpClient({ path, options })
  } catch (error) {
    handleApiError(error, errors, 'Falha ao atualizar opção.')
  }
}
