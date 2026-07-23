'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions, TwoFactorSetupResponse } from '@/src/types'

export async function setupTwoFactor(): Promise<ActionResult<TwoFactorSetupResponse>> {
  try {
    const path = '/account/2fa/setup'
    const options: ApiCustomOptions = { method: 'POST' }

    const data = await httpClient<TwoFactorSetupResponse>({ path, options })
    return { success: true, data }
  } catch (error) {
    return handleApiError(error, {}, 'Falha ao iniciar a configuração da autenticação em duas etapas.')
  }
}
