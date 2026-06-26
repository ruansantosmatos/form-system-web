'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ApiCustomOptions, SectionField } from '@/src/types'

export async function cloneField(formId: number, sectionId: number, fieldId: number): Promise<SectionField> {
  try {
    const path = `/forms/${formId}/sections/${sectionId}/fields/${fieldId}/clone`
    const options: ApiCustomOptions = { method: 'POST' }

    const response = await httpClient<SectionField>({ path, options })
    return response as SectionField
  } catch (error) {
    handleApiError(error, { 404: 'Campo não encontrado.' }, 'Falha ao duplicar campo.')
  }
}
