'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions, UpdateFieldItem } from '@/src/types'

const errors: Record<number, string> = {
  400: 'Dados inválidos.',
  404: 'Seção não encontrada.',
}

export async function updateFields(
  formId: number,
  sectionId: number,
  fields: UpdateFieldItem[],
): Promise<ActionResult<void>> {
  try {
    const path = `/forms/${formId}/sections/${sectionId}/fields`
    const body = JSON.stringify({ fields })
    const options: ApiCustomOptions = { method: 'PATCH', body }
    await httpClient({ path, options })
    return { success: true, data: undefined }
  } catch (error) {
    return handleApiError(error, errors, 'Falha ao atualizar campos.')
  }
}
