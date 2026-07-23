'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions, UpdateRecoveryEmailData } from '@/src/types'

type UpdateRecoveryEmailResponse = {
  message: string
}

export async function updateRecoveryEmail({
  recovery_email,
}: UpdateRecoveryEmailData): Promise<ActionResult<UpdateRecoveryEmailResponse>> {
  try {
    const path = '/account/recovery-email'
    const body = JSON.stringify({ recovery_email })

    const options: ApiCustomOptions = { method: 'PATCH', body }
    const data = await httpClient<UpdateRecoveryEmailResponse>({ path, options })
    return { success: true, data }
  } catch (error) {
    return handleApiError(
      error,
      { 400: 'O e-mail de recuperação deve ser diferente do e-mail da conta.' },
      'Falha ao definir o e-mail de recuperação.',
    )
  }
}
