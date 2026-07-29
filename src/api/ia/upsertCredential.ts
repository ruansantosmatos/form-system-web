'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, AiCredentialResult, ApiCustomOptions, UpsertCredentialData } from '@/src/types'

const errors: Record<number, string> = {
  400: 'Chave de API inválida.',
  404: 'Provedor não encontrado.',
}

export async function upsertCredential(
  providerId: number,
  data: UpsertCredentialData,
): Promise<ActionResult<AiCredentialResult>> {
  try {
    const path = `/ai/providers/${providerId}/credential`
    const body = JSON.stringify(data)

    const options: ApiCustomOptions = { method: 'PUT', body }
    const responseData = await httpClient<AiCredentialResult>({ path, options })
    return { success: true, data: responseData }
  } catch (error) {
    return handleApiError(error, errors, 'Falha ao salvar a credencial do provedor.')
  }
}
