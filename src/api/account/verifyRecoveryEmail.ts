'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions, VerifyRecoveryEmailData } from '@/src/types'

type VerifyRecoveryEmailResponse = {
  message: string
}

export async function verifyRecoveryEmail({
  code,
}: VerifyRecoveryEmailData): Promise<ActionResult<VerifyRecoveryEmailResponse>> {
  try {
    const path = '/account/recovery-email/verify'
    const body = JSON.stringify({ code })

    const options: ApiCustomOptions = { method: 'POST', body }
    const data = await httpClient<VerifyRecoveryEmailResponse>({ path, options })
    return { success: true, data }
  } catch (error) {
    return handleApiError(
      error,
      {
        400: 'Código inválido, expirado ou sem alteração pendente.',
        429: 'Muitas tentativas. Aguarde um minuto e tente novamente.',
      },
      'Falha ao verificar o e-mail de recuperação.',
    )
  }
}
