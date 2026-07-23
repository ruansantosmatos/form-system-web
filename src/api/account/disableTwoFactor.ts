'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions, DisableTwoFactorData } from '@/src/types'

type DisableTwoFactorResponse = {
  message: string
}

export async function disableTwoFactor({
  code,
}: DisableTwoFactorData): Promise<ActionResult<DisableTwoFactorResponse>> {
  try {
    const path = '/account/2fa/disable'
    const body = JSON.stringify({ code })

    const options: ApiCustomOptions = { method: 'POST', body }
    const data = await httpClient<DisableTwoFactorResponse>({ path, options })
    return { success: true, data }
  } catch (error) {
    return handleApiError(
      error,
      {
        400: 'Código inválido, expirado, já utilizado ou a verificação em duas etapas não está ativa.',
        429: 'Muitas tentativas. Aguarde um minuto e tente novamente.',
      },
      'Falha ao desativar a autenticação em duas etapas.',
    )
  }
}
