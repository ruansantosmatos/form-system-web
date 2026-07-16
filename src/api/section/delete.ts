'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions } from '@/src/types'

export async function deleteSection(formId: number, sectionId: number): Promise<ActionResult<void>> {
  try {
    const path = `/forms/${formId}/sections/${sectionId}`
    const options: ApiCustomOptions = { method: 'DELETE' }
    await httpClient({ path, options })
    return { success: true, data: undefined }
  } catch (error) {
    return handleApiError(error, { 404: 'Seção não encontrada.' }, 'Falha ao deletar seção.')
  }
}
