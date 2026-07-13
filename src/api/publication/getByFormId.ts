'use server'
import { httpClient } from '../http-client'
import { ApiRequestError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions, GetPublicationResponse } from '@/src/types'

export async function getPublicationByFormId(
  formId: number,
): Promise<ActionResult<GetPublicationResponse | null>> {
  try {
    const path = `/forms/${formId}/publication`
    const options: ApiCustomOptions = { method: 'GET' }

    const data = await httpClient<GetPublicationResponse>({ path, options })
    return { success: true, data: data ?? null }
  } catch (error) {
    if (error instanceof ApiRequestError && error.status === 404) return { success: true, data: null }
    return { success: false, message: 'Falha ao buscar publicação do formulário.' }
  }
}
