'use server'
import { httpClient } from '../http-client'
import { ApiRequestError } from '@/src/utils'
import type { ApiCustomOptions, FormField } from '@/src/types'

export async function cloneField(formId: number, fieldId: number): Promise<FormField> {
  try {
    const path = `/forms/${formId}/fields/${fieldId}/clone`
    const options: ApiCustomOptions = { method: 'POST' }

    const response = await httpClient<FormField>({ path, options })
    return response as FormField
  } catch (error) {
    if (error instanceof ApiRequestError && error.status === 404) throw new Error('Campo não encontrado.')
    throw new Error('Falha ao duplicar campo.')
  }
}
