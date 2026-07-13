'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions } from '@/src/types'

export async function deleteField(
  formId: number,
  sectionId: number,
  fieldId: number,
): Promise<ActionResult<void>> {
  try {
    const path = `/forms/${formId}/sections/${sectionId}/fields/${fieldId}`
    const options: ApiCustomOptions = { method: 'DELETE' }
    await httpClient({ path, options })
    return { success: true, data: undefined }
  } catch (error) {
    return handleApiError(error, { 404: 'Campo não encontrado.' }, 'Falha ao deletar campo.')
  }
}
