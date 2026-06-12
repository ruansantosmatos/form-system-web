'use server'
import { httpClient } from '../http-client'
import { ApiRequestError } from '@/src/utils'
import type { ApiCustomOptions } from '@/src/types'

export type UpdateFieldOptionData = {
  label: string
  value: string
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
    if (error instanceof ApiRequestError && error.status === 400) throw new Error('Dados inválidos.')
    if (error instanceof ApiRequestError && error.status === 404) throw new Error('Opção não encontrada.')
    throw new Error('Falha ao atualizar opção.')
  }
}
