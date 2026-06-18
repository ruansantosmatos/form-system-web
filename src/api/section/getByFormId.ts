'use server'
import { httpClient } from '../http-client'
import { ApiRequestError } from '@/src/utils'
import type { ApiCustomOptions, GetSectionsResponse } from '@/src/types'

export async function getSectionsByFormId(formId: number): Promise<GetSectionsResponse> {
  try {
    const path = `/forms/${formId}/sections`
    const options: ApiCustomOptions = { method: 'GET' }

    const response = await httpClient<GetSectionsResponse>({ path, options })
    return response as GetSectionsResponse
  } catch (error) {
    if (error instanceof ApiRequestError && error.status === 404) throw new Error('Formulário não encontrado.')
    throw new Error('Falha ao buscar seções.')
  }
}
