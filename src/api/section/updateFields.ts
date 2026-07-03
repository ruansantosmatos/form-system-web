'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ApiCustomOptions, UpdateFieldItem } from '@/src/types'

const errors: Record<number, string> = {
  400: 'Dados inválidos.',
  404: 'Seção não encontrada.',
}

export async function updateFields(formId: number, sectionId: number, fields: UpdateFieldItem[]): Promise<void> {
  try {
    const path = `/forms/${formId}/sections/${sectionId}/fields`
    const body = JSON.stringify({ fields })
    const options: ApiCustomOptions = { method: 'PATCH', body }
    await httpClient({ path, options })
  } catch (error) {
    handleApiError(error, errors, 'Falha ao atualizar campos.')
  }
}
