'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions, CreateImageDto, CreateImageResult } from '@/src/types'

const errors: Record<number, string> = {
  400: 'Dados inválidos.',
  404: 'Campo não encontrado.',
}

export async function createFieldImage(
  formId: number,
  fieldId: number,
  data: CreateImageDto,
): Promise<ActionResult<CreateImageResult>> {
  try {
    const path = `/forms/${formId}/fields/${fieldId}/image`
    const body = JSON.stringify(data)
    const options: ApiCustomOptions = { method: 'POST', body }

    const responseData = await httpClient<CreateImageResult>({ path, options })
    return { success: true, data: responseData }
  } catch (error) {
    return handleApiError(error, errors, 'Falha ao enviar imagem do campo.')
  }
}
