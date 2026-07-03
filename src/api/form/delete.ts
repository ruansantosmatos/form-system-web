'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ApiCustomOptions } from '@/src/types'

export async function deleteForm(id: number): Promise<void> {
  try {
    const path = `/forms/${id}`
    const options: ApiCustomOptions = { method: 'DELETE' }
    await httpClient({ path, options })
  } catch (error) {
    handleApiError(error, { 404: 'Formulário não encontrado.' }, 'Falha ao deletar formulário.')
  }
}
