'use server'
import { httpClient } from '../http-client'
import { ApiRequestError } from '@/src/utils'
import type { ApiCustomOptions, FieldOption } from '@/src/types'

export async function getFieldOptions(formId: number, sectionId: number, fieldId: number): Promise<FieldOption[]> {
  try {
    const path = `/forms/${formId}/sections/${sectionId}/fields/${fieldId}/options`
    const options: ApiCustomOptions = { method: 'GET' }

    const response = await httpClient<FieldOption[]>({ path, options })
    return response as FieldOption[]
  } catch (error) {
    if (error instanceof ApiRequestError && error.status === 404) throw new Error('Campo não encontrado.')
    throw new Error('Falha ao buscar opções do campo.')
  }
}
