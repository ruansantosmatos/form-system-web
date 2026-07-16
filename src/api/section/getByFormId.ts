'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions, GetSectionsResponse } from '@/src/types'

export async function getSectionsByFormId(formId: number): Promise<ActionResult<GetSectionsResponse>> {
  try {
    const path = `/forms/${formId}/sections`
    const options: ApiCustomOptions = { method: 'GET' }

    const data = await httpClient<GetSectionsResponse>({ path, options })
    return { success: true, data }
  } catch (error) {
    return handleApiError(error, { 404: 'Formulário não encontrado.' }, 'Falha ao buscar seções.')
  }
}
