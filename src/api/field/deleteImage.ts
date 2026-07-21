'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions } from '@/src/types'

export async function deleteFieldImage(formId: number, fieldId: number): Promise<ActionResult<void>> {
  try {
    const path = `/forms/${formId}/fields/${fieldId}/image`
    const options: ApiCustomOptions = { method: 'DELETE' }
    await httpClient({ path, options })
    return { success: true, data: undefined }
  } catch (error) {
    return handleApiError(error, { 404: 'Imagem não encontrada.' }, 'Falha ao deletar imagem do campo.')
  }
}
