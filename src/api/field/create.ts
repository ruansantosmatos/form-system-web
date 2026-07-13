'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions, CreateFieldData, CreateFieldResponse } from '@/src/types'

const errors: Record<number, string> = {
  400: 'Dados inválidos.',
  404: 'Formulário não encontrado.',
}

export async function createField(
  formId: number,
  data: CreateFieldData,
): Promise<ActionResult<CreateFieldResponse>> {
  try {
    const path = `/forms/${formId}/fields`
    const body = JSON.stringify(data)
    const options: ApiCustomOptions = { method: 'POST', body }

    const responseData = await httpClient<CreateFieldResponse>({ path, options })
    return { success: true, data: responseData }
  } catch (error) {
    return handleApiError(error, errors, 'Falha ao criar campo.')
  }
}
