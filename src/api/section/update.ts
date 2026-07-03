'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ApiCustomOptions, UpdateSectionItem } from '@/src/types'

const errors: Record<number, string> = {
  400: 'Dados inválidos.',
  404: 'Formulário não encontrado.',
}

export async function updateSections(formId: number, sections: UpdateSectionItem[]): Promise<void> {
  try {
    const path = `/forms/${formId}/sections`
    const body = JSON.stringify({ sections: sections })

    const options: ApiCustomOptions = { method: 'PATCH', body }
    await httpClient({ path, options })
  } catch (error) {
    handleApiError(error, errors, 'Falha ao atualizar seções.')
  }
}
