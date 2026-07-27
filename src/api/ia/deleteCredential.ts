'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions } from '@/src/types'

export async function deleteCredential(providerId: number): Promise<ActionResult<void>> {
  try {
    const path = `/ai/providers/${providerId}/credential`
    const options: ApiCustomOptions = { method: 'DELETE' }

    await httpClient({ path, options })
    return { success: true, data: undefined }
  } catch (error) {
    return handleApiError(error, { 404: 'Credencial não encontrada.' }, 'Falha ao remover a credencial do provedor.')
  }
}
