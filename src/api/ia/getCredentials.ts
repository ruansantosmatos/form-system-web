'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, AiCredentialResult, ApiCustomOptions } from '@/src/types'

export async function getCredentials(): Promise<ActionResult<AiCredentialResult[]>> {
  try {
    const path = '/ai/credentials'
    const options: ApiCustomOptions = { method: 'GET' }

    const data = await httpClient<AiCredentialResult[]>({ path, options })
    return { success: true, data }
  } catch (error) {
    return handleApiError(error, {}, 'Falha ao carregar as credenciais de IA.')
  }
}
