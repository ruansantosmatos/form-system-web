'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions, Section } from '@/src/types'

export async function cloneSection(formId: number, sectionId: number): Promise<ActionResult<Section>> {
  try {
    const path = `/forms/${formId}/sections/${sectionId}/clone`
    const options: ApiCustomOptions = { method: 'POST' }

    const data = await httpClient<Section>({ path, options })
    return { success: true, data }
  } catch (error) {
    return handleApiError(error, { 404: 'Seção não encontrada.' }, 'Falha ao clonar seção.')
  }
}
