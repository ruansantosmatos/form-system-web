'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions, LoginSuccessResponse, VerifyTwoFactorData } from '@/src/types'

export async function verifyTwoFactor({
  challenge_token,
  code,
}: VerifyTwoFactorData): Promise<ActionResult<LoginSuccessResponse>> {
  try {
    const path = '/auth/login/verify-2fa'
    const body = JSON.stringify({ challenge_token, code })

    const options: ApiCustomOptions = { method: 'POST', body }
    const data = await httpClient<LoginSuccessResponse>({ path, options })
    return { success: true, data }
  } catch (error) {
    return handleApiError(
      error,
      {
        400: 'Código inválido ou expirado.',
        401: 'A verificação expirou. Faça login novamente.',
        429: 'Muitas tentativas. Aguarde um minuto e tente novamente.',
      },
      'Falha ao verificar o código.',
    )
  }
}
