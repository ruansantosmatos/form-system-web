'use server'
import { httpClient } from '../http-client'
import { ApiRequestError } from '@/src/utils'
import type { ApiCustomOptions, SectionField } from '@/src/types'

export async function cloneField(formId: number, sectionId: number, fieldId: number): Promise<SectionField> {
  try {
    const path = `/forms/${formId}/sections/${sectionId}/fields/${fieldId}/clone`
    const options: ApiCustomOptions = { method: 'POST' }

    const response = await httpClient<SectionField>({ path, options })
    return response as SectionField
  } catch (error) {
    if (error instanceof ApiRequestError && error.status === 404) throw new Error('Campo não encontrado.')
    throw new Error('Falha ao duplicar campo.')
  }
}
