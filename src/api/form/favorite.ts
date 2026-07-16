'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions } from '@/src/types'

export async function favoriteForm(id: number): Promise<ActionResult<void>> {
  try {
    const path = `/forms/${id}/favorite`
    const options: ApiCustomOptions = { method: 'PATCH' }
    await httpClient({ path, options })
    return { success: true, data: undefined }
  } catch (error) {
    return handleApiError(error, { 404: 'Formulário não encontrado.' }, 'Falha ao atualizar favorito.')
  }
}
