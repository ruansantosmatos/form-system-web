'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions, SectionField } from '@/src/types'

export async function getFieldsBySectionId(
  formId: number,
  sectionId: number,
): Promise<ActionResult<SectionField[]>> {
  try {
    const path = `/forms/${formId}/sections/${sectionId}/fields`
    const options: ApiCustomOptions = { method: 'GET' }

    const data = await httpClient<SectionField[]>({ path, options })
    return { success: true, data }
  } catch (error) {
    return handleApiError(error, { 404: 'Seção não encontrada.' }, 'Falha ao buscar campos da seção.')
  }
}
