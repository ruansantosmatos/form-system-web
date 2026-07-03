'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ApiCustomOptions } from '@/src/types'

export async function deleteFieldOption(
  formId: number,
  sectionId: number,
  fieldId: number,
  optionId: number,
): Promise<void> {
  try {
    const path = `/forms/${formId}/sections/${sectionId}/fields/${fieldId}/options/${optionId}`
    const options: ApiCustomOptions = { method: 'DELETE' }
    await httpClient({ path, options })
  } catch (error) {
    handleApiError(error, { 404: 'Opção não encontrada.' }, 'Falha ao deletar opção.')
  }
}
