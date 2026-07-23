'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions, ConfirmTwoFactorData, ConfirmTwoFactorResponse } from '@/src/types'

export async function confirmTwoFactor({
  code,
}: ConfirmTwoFactorData): Promise<ActionResult<ConfirmTwoFactorResponse>> {
  try {
    const path = '/account/2fa/confirm'
    const body = JSON.stringify({ code })

    const options: ApiCustomOptions = { method: 'POST', body }
    const data = await httpClient<ConfirmTwoFactorResponse>({ path, options })
    return { success: true, data }
  } catch (error) {
    return handleApiError(
      error,
      {
        400: 'Nenhuma configuração em andamento ou código inválido/expirado.',
        429: 'Muitas tentativas. Aguarde um minuto e tente novamente.',
      },
      'Falha ao confirmar a autenticação em duas etapas.',
    )
  }
}
