'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ApiCustomOptions } from '@/src/types'

export async function deleteSection(formId: number, sectionId: number): Promise<void> {
  try {
    const path = `/forms/${formId}/sections/${sectionId}`
    const options: ApiCustomOptions = { method: 'DELETE' }
    await httpClient({ path, options })
  } catch (error) {
    handleApiError(error, { 404: 'Seção não encontrada.' }, 'Falha ao deletar seção.')
  }
}
