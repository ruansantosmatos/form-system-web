'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions, FieldOption } from '@/src/types'

export async function getFieldOptions(
  formId: number,
  sectionId: number,
  fieldId: number,
): Promise<ActionResult<FieldOption[]>> {
  try {
    const path = `/forms/${formId}/sections/${sectionId}/fields/${fieldId}/options`
    const options: ApiCustomOptions = { method: 'GET' }

    const data = await httpClient<FieldOption[]>({ path, options })
    return { success: true, data }
  } catch (error) {
    return handleApiError(error, { 404: 'Campo não encontrado.' }, 'Falha ao buscar opções do campo.')
  }
}
