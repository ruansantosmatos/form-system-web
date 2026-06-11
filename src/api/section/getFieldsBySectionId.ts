'use server'
import { httpClient } from '../http-client'
import { ApiRequestError } from '@/src/utils'
import type { ApiCustomOptions, SectionField } from '@/src/types'

export async function getFieldsBySectionId(
  formId: number,
  sectionId: number,
): Promise<SectionField[]> {
  try {
    const path = `/forms/${formId}/sections/${sectionId}/fields`
    const options: ApiCustomOptions = { method: 'GET' }

    const response = await httpClient<SectionField[]>({ path, options })
    return response as SectionField[]
  } catch (error) {
    if (error instanceof ApiRequestError && error.status === 404) throw new Error('Seção não encontrada.')
    throw new Error('Falha ao buscar campos da seção.')
  }
}
