'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions, CreateFormData } from '@/src/types'

export async function updateForm(
  id: number,
  { title, description }: CreateFormData,
): Promise<ActionResult<void>> {
  try {
    const path = `/forms/${id}`
    const body = JSON.stringify({ title, description })

    const options: ApiCustomOptions = { method: 'PATCH', body }
    await httpClient({ path, options })
    return { success: true, data: undefined }
  } catch (error) {
    return handleApiError(error, { 400: 'Dados inválidos.' }, 'Falha ao atualizar formulário.')
  }
}
