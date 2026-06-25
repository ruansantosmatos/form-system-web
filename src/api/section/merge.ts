'use server'
import { httpClient } from '../http-client'
import { ApiRequestError } from '@/src/utils'
import type { ApiCustomOptions, SectionWithFields } from '@/src/types'

export async function mergeSections(formId: number, sourceId: number, targetId: number): Promise<SectionWithFields> {
  try {
    const path = `/forms/${formId}/sections/${sourceId}/merge/${targetId}`
    const options: ApiCustomOptions = { method: 'POST' }

    const response = await httpClient<SectionWithFields>({ path, options })
    return response as SectionWithFields
  } catch (error) {
    if (error instanceof ApiRequestError && error.status === 404) throw new Error('Seção não encontrada.')
    throw new Error('Falha ao mesclar seções.')
  }
}
