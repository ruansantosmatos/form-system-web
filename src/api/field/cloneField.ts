'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions, FormField } from '@/src/types'

export async function cloneField(formId: number, fieldId: number): Promise<ActionResult<FormField>> {
  try {
    const path = `/forms/${formId}/fields/${fieldId}/clone`
    const options: ApiCustomOptions = { method: 'POST' }

    const data = await httpClient<FormField>({ path, options })
    return { success: true, data }
  } catch (error) {
    return handleApiError(error, { 404: 'Campo não encontrado.' }, 'Falha ao duplicar campo.')
  }
}
