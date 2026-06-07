'use server'
import { httpClient } from '../http-client'
import { ApiRequestError } from '@/src/utils'
import type { ApiCustomOptions } from '@/src/types'

export async function deleteForm(id: number): Promise<void> {
  try {
    const path = `/forms/${id}`
    const options: ApiCustomOptions = { method: 'DELETE' }
    await httpClient({ path, options })
  } catch (error) {
    if (error instanceof ApiRequestError && error.status === 404) throw new Error('Formulário não encontrado.')
    throw new Error('Falha ao deletar formulário.')
  }
}
