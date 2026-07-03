'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ApiCustomOptions } from '@/src/types'

export async function deleteField(formId: number, sectionId: number, fieldId: number): Promise<void> {
  try {
    const path = `/forms/${formId}/sections/${sectionId}/fields/${fieldId}`
    const options: ApiCustomOptions = { method: 'DELETE' }
    await httpClient({ path, options })
  } catch (error) {
    handleApiError(error, { 404: 'Campo não encontrado.' }, 'Falha ao deletar campo.')
  }
}
