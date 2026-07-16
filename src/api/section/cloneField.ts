'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions, SectionField } from '@/src/types'

export async function cloneField(
  formId: number,
  sectionId: number,
  fieldId: number,
): Promise<ActionResult<SectionField>> {
  try {
    const path = `/forms/${formId}/sections/${sectionId}/fields/${fieldId}/clone`
    const options: ApiCustomOptions = { method: 'POST' }

    const data = await httpClient<SectionField>({ path, options })
    return { success: true, data }
  } catch (error) {
    return handleApiError(error, { 404: 'Campo não encontrado.' }, 'Falha ao duplicar campo.')
  }
}
