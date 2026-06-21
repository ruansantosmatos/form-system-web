'use server'
import { httpClient } from '../http-client'
import { ApiRequestError } from '@/src/utils'
import type { ApiCustomOptions, Section } from '@/src/types'

export async function cloneSection(formId: number, sectionId: number): Promise<Section> {
  try {
    const path = `/forms/${formId}/sections/${sectionId}/clone`
    const options: ApiCustomOptions = { method: 'POST' }

    const response = await httpClient<Section>({ path, options })
    return response as Section
  } catch (error) {
    if (error instanceof ApiRequestError && error.status === 404) throw new Error('Seção não encontrada.')
    throw new Error('Falha ao clonar seção.')
  }
}
