'use server'
import { httpClient } from '../http-client'
import { ApiRequestError } from '@/src/utils'
import type { ApiCustomOptions, UpdateFieldItem } from '@/src/types'

export async function updateFields(formId: number, fields: UpdateFieldItem[]): Promise<void> {
  try {
    const path = `/forms/${formId}/fields`
    const body = JSON.stringify({ fields })
    const options: ApiCustomOptions = { method: 'PATCH', body }
    await httpClient({ path, options })
  } catch (error) {
    if (error instanceof ApiRequestError && error.status === 400) throw new Error('Dados inválidos.')
    if (error instanceof ApiRequestError && error.status === 404) throw new Error('Formulário não encontrado.')
    throw new Error('Falha ao atualizar campos.')
  }
}
