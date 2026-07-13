'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions, UpdateSectionItem } from '@/src/types'

const errors: Record<number, string> = {
  400: 'Dados inválidos.',
  404: 'Formulário não encontrado.',
}

export async function updateSections(
  formId: number,
  sections: UpdateSectionItem[],
): Promise<ActionResult<void>> {
  try {
    const path = `/forms/${formId}/sections`
    const body = JSON.stringify({ sections: sections })

    const options: ApiCustomOptions = { method: 'PATCH', body }
    await httpClient({ path, options })
    return { success: true, data: undefined }
  } catch (error) {
    return handleApiError(error, errors, 'Falha ao atualizar seções.')
  }
}
