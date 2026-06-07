'use server'
import { httpClient } from '../http-client'
import { ApiRequestError } from '@/src/utils'
import type { ApiCustomOptions, CreateFormData } from '@/src/types'

export async function updateForm(id: number, { title, description }: CreateFormData): Promise<void> {
  try {
    const path = `/forms/${id}`
    const body = JSON.stringify({ title, description })

    const options: ApiCustomOptions = { method: 'PATCH', body }
    await httpClient({ path, options })
  } catch (error) {
    if (error instanceof ApiRequestError && error.status === 400) throw new Error('Dados inválidos.')
    throw new Error('Falha ao atualizar formulário.')
  }
}
