'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ApiCustomOptions, CreateFieldData, CreateFieldResponse } from '@/src/types'

const errors: Record<number, string> = {
  400: 'Dados inválidos.',
  404: 'Formulário não encontrado.',
}

export async function createField(formId: number, data: CreateFieldData): Promise<CreateFieldResponse> {
  try {
    const path = `/forms/${formId}/fields`
    const body = JSON.stringify(data)
    const options: ApiCustomOptions = { method: 'POST', body }

    const response = await httpClient<CreateFieldResponse>({ path, options })
    return response as CreateFieldResponse
  } catch (error) {
    handleApiError(error, errors, 'Falha ao criar campo.')
  }
}
