'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions } from '@/src/types'

export async function deleteForm(id: number): Promise<ActionResult<void>> {
  try {
    const path = `/forms/${id}`
    const options: ApiCustomOptions = { method: 'DELETE' }
    await httpClient({ path, options })
    return { success: true, data: undefined }
  } catch (error) {
    return handleApiError(error, { 404: 'Formulário não encontrado.' }, 'Falha ao deletar formulário.')
  }
}
