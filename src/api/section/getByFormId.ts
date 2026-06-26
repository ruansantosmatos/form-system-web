'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ApiCustomOptions, GetSectionsResponse } from '@/src/types'

export async function getSectionsByFormId(formId: number): Promise<GetSectionsResponse> {
  try {
    const path = `/forms/${formId}/sections`
    const options: ApiCustomOptions = { method: 'GET' }

    const response = await httpClient<GetSectionsResponse>({ path, options })
    return response as GetSectionsResponse
  } catch (error) {
    handleApiError(error, { 404: 'Formulário não encontrado.' }, 'Falha ao buscar seções.')
  }
}
