'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions, CreateImageDto, CreateImageResult } from '@/src/types'

const errors: Record<number, string> = {
  400: 'Dados inválidos.',
  404: 'Seção não encontrada.',
}

export async function createSectionImage(
  formId: number,
  sectionId: number,
  data: CreateImageDto,
): Promise<ActionResult<CreateImageResult>> {
  try {
    const path = `/forms/${formId}/sections/${sectionId}/image`
    const body = JSON.stringify(data)
    const options: ApiCustomOptions = { method: 'POST', body }

    const responseData = await httpClient<CreateImageResult>({ path, options })
    return { success: true, data: responseData }
  } catch (error) {
    return handleApiError(error, errors, 'Falha ao enviar imagem da seção.')
  }
}
