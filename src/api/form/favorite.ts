'use server'
import { httpClient } from '../http-client'
import { ApiRequestError } from '@/src/utils'
import type { ApiCustomOptions } from '@/src/types'

export async function favoriteForm(id: number): Promise<void> {
  try {
    const path = `/forms/${id}/favorite`
    const options: ApiCustomOptions = { method: 'PATCH' }
    await httpClient({ path, options })
  } catch (error) {
    if (error instanceof ApiRequestError && error.status === 404) throw new Error('Formulário não encontrado.')
    throw new Error('Falha ao atualizar favorito.')
  }
}
