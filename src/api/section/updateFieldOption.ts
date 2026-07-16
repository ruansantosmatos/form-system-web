'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions, UpdateFieldOptionData } from '@/src/types'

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
): Promise<ActionResult<void>> {
  try {
    const path = `/forms/${formId}/sections/${sectionId}/fields/${fieldId}/options/${optionId}`
    const body = JSON.stringify(data)

    const options: ApiCustomOptions = { method: 'PATCH', body }
    await httpClient({ path, options })
    return { success: true, data: undefined }
  } catch (error) {
    return handleApiError(error, errors, 'Falha ao atualizar opção.')
  }
}
