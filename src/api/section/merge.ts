'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions, SectionWithFields } from '@/src/types'

export async function mergeSections(
  formId: number,
  sourceId: number,
  targetId: number,
): Promise<ActionResult<SectionWithFields>> {
  try {
    const path = `/forms/${formId}/sections/${sourceId}/merge/${targetId}`
    const options: ApiCustomOptions = { method: 'POST' }

    const data = await httpClient<SectionWithFields>({ path, options })
    return { success: true, data }
  } catch (error) {
    return handleApiError(error, { 404: 'Seção não encontrada.' }, 'Falha ao mesclar seções.')
  }
}
